export type PageType = 'home' | 'experience' | 'projects' | 'highlights' | 'contact';

export interface AppState {
  currentPage: PageType;
}
