export interface User {
  _id: string;
  username?: string;
  email: string;
  profilePic: string;
  isVerified: boolean;
  googleId?: string;
  provider: string;
}

export interface UserState {
  currentUser: User | null;
  loading: boolean;
}

export interface Post {
  _id: string;
  title: string;
  description: string;
  slug: string;
  user: User;
  img?: string;
}
