import { Request, Response } from "express";
import propertyService from "../services/property.service";

export const getAllProperties = async (_req: Request, res: Response) => {
    const properties = await propertyService.getAll();
    res.json(properties);
};

export const getPropertyBySlug = async (req: Request, res: Response) => {
    const property = await propertyService.getBySlug(req.params.slug);
    if (!property) return res.status(404).json({ message: "Not found" });
    res.json(property);
};

export const createProperty = async (req: Request, res: Response) => {
    const property = await propertyService.create(req.body);
    res.json(property);
};
