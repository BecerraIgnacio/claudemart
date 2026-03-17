export type Comment = {
  id: string
  item_id: string
  user_id: string
  parent_id: string | null
  body: string
  created_at: string
  updated_at: string
}

export type CommentWithAuthor = Comment & {
  author: {
    username: string
    display_name: string
    avatar_url: string
  }
}
