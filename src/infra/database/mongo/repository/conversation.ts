import { Types } from 'mongoose'
import { Conversation, IConversation } from '../schemas/conversation'

export class ConversationRepository {
  async create(data: {
    participants: string[]
    isGroup?: boolean
    name?: string
  }): Promise<IConversation> {
    return Conversation.create(data)
  }

  async findById(id: string): Promise<IConversation | null> {
    return Conversation.findById(id).lean()
  }

  async findByParticipant(userId: string): Promise<IConversation[]> {
    return Conversation.find({ participants: userId })
      .sort({ updatedAt: -1 })
      .lean()
  }

  async findDirectConversation(
    userIdA: string,
    userIdB: string
  ): Promise<IConversation | null> {
    return Conversation.findOne({
      isGroup: false,
      participants: { $all: [userIdA, userIdB], $size: 2 },
    }).lean()
  }

  async updateLastMessage(
    conversationId: string,
    messageId: Types.ObjectId
  ): Promise<void> {
    await Conversation.findByIdAndUpdate(conversationId, {
      lastMessage: messageId,
    })
  }

  async addParticipant(
    conversationId: string,
    userId: string
  ): Promise<IConversation | null> {
    return Conversation.findByIdAndUpdate(
      conversationId,
      { $addToSet: { participants: userId } }, // evita duplicar
      { new: true }
    )
  }

  async removeParticipant(
    conversationId: string,
    userId: string
  ): Promise<IConversation | null> {
    return Conversation.findByIdAndUpdate(
      conversationId,
      { $pull: { participants: userId } },
      { new: true }
    )
  }

  async delete(id: string): Promise<void> {
    await Conversation.findByIdAndDelete(id)
  }
}