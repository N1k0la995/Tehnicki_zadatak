export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
  tags: string[];
  reactions: reaction;
  views:number;
}

export interface reaction {
 likes:number,
 dislikes:number
}