import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { AppError } from "../../shared/errors/app-error.js";

import { conversationsService } from "./conversations.service.js";

import {
  createConversationSchema,
  conversationParamsSchema,
  sendMessageSchema,
  getMessagesQuerySchema,
} from "./conversations.validation.js";

export const conversationsController = {
  async getConversations(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      if (!req.auth) {
        throw new AppError("Authentication required", 401);
      }

      const conversations =
        await conversationsService.getConversations(
          req.auth.userId,
        );

      res.status(200).json({
        success: true,
        data: { conversations },
      });
    } catch (error) {
      next(error);
    }
  },

  async createConversation(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      if (!req.auth) {
        throw new AppError("Authentication required", 401);
      }

      const validation =
        createConversationSchema.safeParse(req.body);

      if (!validation.success) {
        throw new AppError(
          validation.error.issues[0].message,
          400,
        );
      }

      const conversation =
        await conversationsService.createConversation(
          req.auth.userId,
          validation.data.userId,
        );

      res.status(201).json({
        success: true,
        data: { conversation },
      });
    } catch (error) {
      next(error);
    }
  },

  async getMessages(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      if (!req.auth) {
        throw new AppError("Authentication required", 401);
      }

      const paramsValidation =
        conversationParamsSchema.safeParse(req.params);

      if (!paramsValidation.success) {
        throw new AppError("Invalid conversation ID", 400);
      }

      const queryValidation =
        getMessagesQuerySchema.safeParse(req.query);

      if (!queryValidation.success) {
        throw new AppError(
          queryValidation.error.issues[0].message,
          400,
        );
      }

      const result = await conversationsService.getMessages(
        req.auth.userId,
        paramsValidation.data.conversationId,
        queryValidation.data.before,
        queryValidation.data.limit,
      );

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },

  async sendMessage(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      if (!req.auth) {
        throw new AppError("Authentication required", 401);
      }

      const paramsValidation =
        conversationParamsSchema.safeParse(req.params);

      if (!paramsValidation.success) {
        throw new AppError("Invalid conversation ID", 400);
      }

      const bodyValidation =
        sendMessageSchema.safeParse(req.body);

      if (!bodyValidation.success) {
        throw new AppError(
          bodyValidation.error.issues[0].message,
          400,
        );
      }

      const message = await conversationsService.sendMessage(
        req.auth.userId,
        paramsValidation.data.conversationId,
        bodyValidation.data.content,
        bodyValidation.data.clientMessageId,
      );

      res.status(201).json({
        success: true,
        data: { message },
      });
    } catch (error) {
      next(error);
    }
  },
};
