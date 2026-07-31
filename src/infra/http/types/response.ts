export type ApiSuccess<T> = {
  success: true
  data: T
}

export type ApiSuccessMany<T> = {
  success: true
  data: T[]
  pagination: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}

export type ApiError = {
  success: false
  message: string
}