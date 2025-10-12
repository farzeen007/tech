export interface BlogAuthor {
  name?: string;
}

export interface BlogPost {
  urlkey: string;
  title: string;
  content: string;
  image?: string;
  author?: BlogAuthor;
  published_date?: string;
  created_at?: string;
}

export interface BlogListProps {
  initialData?: BlogPost[];
  featured: BlogPost;
}



