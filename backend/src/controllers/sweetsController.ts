import { Request, Response } from "express";
import * as model from "../models/sweetModel";

/* =========================
   CREATE SWEET (ADMIN)
========================= */
export async function createSweet(req: Request, res: Response) {
  try {
    const { name, category, price, quantity } = req.body;

    if (!name || !category || price == null || quantity == null) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const sweet = await model.createSweet({
      name,
      category,
      price: Number(price),
      quantity: Number(quantity),
    });

    res.status(201).json(sweet);
  } catch {
    res.status(500).json({ error: "Failed to create sweet" });
  }
}

/* =========================
   LIST SWEETS
========================= */
export async function listSweets(req: Request, res: Response) {
  try {
    const items = await model.listSweets();
    res.json(items);
  } catch {
    res.status(500).json({ error: "Failed to fetch sweets" });
  }
}

/* =========================
   GET SWEET BY ID
========================= */
export async function getSweet(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid sweet ID" });
    }

    const sweet = await model.getSweetById(id);
    if (!sweet) {
      return res.status(404).json({ error: "Not found" });
    }

    res.json(sweet);
  } catch {
    res.status(500).json({ error: "Failed to fetch sweet" });
  }
}

/* =========================
   UPDATE SWEET (ADMIN)
========================= */
/* =========================
   UPDATE SWEET (ADMIN)
========================= */
export async function updateSweet(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: 'Invalid sweet ID' });
    }

    const { name, category, price, quantity } = req.body;
    const data: any = {};

    if (name !== undefined) data.name = name;
    if (category !== undefined) data.category = category;

    if (price !== undefined) {
      if (Number(price) < 0) {
        return res.status(400).json({ error: 'Price must be >= 0' });
      }
      data.price = Number(price);
    }

    if (quantity !== undefined) {
      if (Number(quantity) < 0) {
        return res.status(400).json({ error: 'Quantity must be >= 0' });
      }
      data.quantity = Number(quantity);
    }

    if (Object.keys(data).length === 0) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }

    const updated = await model.updateSweet(id, data);

    if (!updated) {
      return res.status(404).json({ error: 'Sweet not found' });
    }

    res.json(updated);
  } catch {
    res.status(500).json({ error: 'Failed to update sweet' });
  }
}


/* =========================
   DELETE SWEET (ADMIN)
========================= */
export async function deleteSweet(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid sweet ID" });
    }

    await model.deleteSweet(id);
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: "Failed to delete sweet" });
  }
}

/* =========================
   PURCHASE SWEET
========================= */
export async function purchaseSweet(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid sweet ID" });
    }

    const sweet = await model.getSweetById(id);
    if (!sweet) {
      return res.status(404).json({ error: "Not found" });
    }

    if (sweet.quantity <= 0) {
      return res.status(400).json({ error: "Out of stock" });
    }

    const updated = await model.changeQuantity(id, -1);
    res.json(updated);
  } catch {
    res.status(500).json({ error: "Failed to purchase sweet" });
  }
}

/* =========================
   RESTOCK SWEET (ADMIN)
========================= */
export async function restockSweet(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const { amount } = req.body;

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid sweet ID" });
    }

    if (amount == null) {
      return res.status(400).json({ error: "amount required" });
    }

    if (Number(amount) <= 0) {
      return res.status(400).json({ error: "Amount must be > 0" });
    }

    const updated = await model.changeQuantity(id, Number(amount));

    if (!updated) {
      return res.status(404).json({ error: "Sweet not found" });
    }

    res.json(updated);
  } catch {
    res.status(500).json({ error: "Failed to restock sweet" });
  }
}

/* =========================
   SEARCH SWEETS
========================= */
export async function searchSweets(req: Request, res: Response) {
  try {
    const { name, category, minPrice, maxPrice } = req.query;

    const results = await model.searchSweets({
      name: name ? String(name) : undefined,
      category: category ? String(category) : undefined,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
    });

    res.json(results);
  } catch {
    res.status(500).json({ error: "Search failed" });
  }
}
