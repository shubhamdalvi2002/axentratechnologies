export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  deliverables: string[];
  technologies: string[];
  imageUrl?: string;
  liveUrl?: string;
  year?: string;
}

// Add real delivered client projects here when ready to publish.
// When empty, the Portfolio page and Home preview automatically display a clean preparation state.
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [];
