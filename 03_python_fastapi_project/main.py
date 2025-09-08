
from contextlib import asynccontextmanager
from typing import List, Dict

from fastapi import Depends, FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from config import settings
from database import Product, create_tables, get_db


# In-memory cart for demo (replace with DB in production)
cart: Dict[int, int] = {}  # product_id -> count



class ProductCreate(BaseModel):
    name: str
    price: float
    description: str | None = None
    stock: int

class ProductUpdate(BaseModel):
    name: str | None = None
    price: float | None = None
    description: str | None = None
    stock: int | None = None

class ProductResponse(BaseModel):
    id: int
    name: str
    price: float
    description: str | None = None
    stock: int

    class Config:
        from_attributes = True



@asynccontextmanager
async def lifespan(app: FastAPI):
    await create_tables()
    yield




app = FastAPI(title=settings.app_name, lifespan=lifespan)


# Allow all origins for development; restrict in production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Cart API models and endpoints ---
class CartAddRequest(BaseModel):
    product_id: int
    count: int = 1

class CartCountResponse(BaseModel):
    count: int

class CartResponse(BaseModel):
    items: Dict[int, int]

@app.get("/cart/count", response_model=CartCountResponse)
async def get_cart_count():
    return {"count": sum(cart.values())}

@app.get("/cart", response_model=CartResponse)
async def get_cart():
    return {"items": cart}

@app.post("/cart/add", response_model=CartCountResponse)
async def add_to_cart(req: CartAddRequest, db: AsyncSession = Depends(get_db)):
    db_product = await db.get(Product, req.product_id)
    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")
    if db_product.stock < req.count:
        raise HTTPException(status_code=400, detail="Not enough stock")
    cart[req.product_id] = cart.get(req.product_id, 0) + req.count
    db_product.stock -= req.count
    await db.commit()
    await db.refresh(db_product)
    return {"count": sum(cart.values())}


@app.post("/products/", response_model=ProductResponse)
async def create_product(
    product: ProductCreate,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Product).filter(Product.name == product.name))
    db_product = result.first()

    if db_product:
        raise HTTPException(
            status_code=400, detail="Product already registered")

    db_product = Product(
        name=product.name,
        price=product.price,
        description=product.description,
        stock=product.stock,
    )
    db.add(db_product)
    await db.commit()
    await db.refresh(db_product)
    return db_product


@app.get("/products/", response_model=List[ProductResponse])
async def get_products(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Product))
    db_product = result.scalars().all()
    return db_product


@app.get("/products/{product_id}", response_model=ProductResponse)
async def get_product(product_id: int, db: AsyncSession = Depends(get_db)):
    db_product = await db.get(Product, product_id)
    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")
    return db_product


@app.put("/products/{product_id}", response_model=ProductResponse)
async def update_product(
    product_id: int,
    product_update: ProductUpdate,
    db: AsyncSession = Depends(get_db)
):
    db_product = await db.get(Product, product_id)
    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")

    for field, value in product_update.model_dump(exclude_unset=True).items():
        setattr(db_product, field, value)

    await db.commit()
    await db.refresh(db_product)
    return db_product


@app.delete("/products/{product_id}", status_code=204)
async def delete_product(product_id: int, db: AsyncSession = Depends(get_db)):
    db_product = await db.get(Product, product_id)

    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")

    await db.delete(db_product)
    await db.commit()


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
