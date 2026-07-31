import { Filter } from "mongodb";
import { Message, IMessage } from "../schemas/message";

export class MessageRepository {
  async create(data: {
    conversation: string;
    senderId: string;
    content: string;
  }): Promise<IMessage> {
    return Message.create(data);
  }

  async findByConversation(
    conversationId: string,
    options?: { limit?: number; before?: Date },
  ): Promise<IMessage[]> {
    const query: Filter<typeof Message> = {
      conversation: conversationId,
    };
    if (options?.before) {
      query.createdAt = { $lt: options.before };
    }

    return Message.find(query)
      .sort({ createdAt: -1 })
      .limit(options?.limit ?? 50)
      .lean();
  }

  async markAsRead(
    messageId: string,
    userId: string,
  ): Promise<IMessage | null> {
    return Message.findByIdAndUpdate(
      messageId,
      { $addToSet: { readBy: userId } },
      { new: true },
    );
  }

  async markAllAsRead(conversationId: string, userId: string): Promise<void> {
    await Message.updateMany(
      { conversation: conversationId, readBy: { $ne: userId } },
      { $addToSet: { readBy: userId } },
    );
  }

  async delete(messageId: string): Promise<void> {
    await Message.findByIdAndUpdate(
      messageId,
      { $addToSet: { deletedAt: new Date() } },
      { new: true },
    );
  }
}
