# 🏗️ Component Architecture

Our application follows a modular, atomic-inspired hierarchy designed for scalability and clear data flow.

## 1. Architectural Pattern
We employ a **Component-Based Architecture** using React's functional components. This allows for high reusability and isolated testing of UI elements.

## 2. Component Hierarchy
```mermaid
graph TD
    App[App.jsx] --> Router{HashRouter}
    Router --> Suspense(Suspense Fallback: PageLoader)
    Suspense --> Pages[Pages]
    
    subgraph Pages
        Home[Home.jsx]
        Services[Services.jsx]
        Portfolio[Portfolio.jsx]
        About[About.jsx]
        Contact[Contact.jsx]
    end
    
    subgraph CommonComponents
        Header[Header.jsx]
        Footer[Footer.jsx]
        SEO[SEO.jsx]
    end
    
    subgraph UIComponents
        Hero[Hero.jsx]
        FeatureCard[FeatureCard.jsx]
        ThemeToggle[ThemeToggle.jsx]
        GlobalSearch[GlobalSearch.jsx]
    end
    
    Pages --> CommonComponents
    Home --> Hero
    Home --> FeatureCard
    Services --> FeatureCard
    Portfolio --> SEO
    Contact --> SEO
    Header --> ThemeToggle
    Header --> GlobalSearch
```

## 3. Data Flow & State Management
- **Unidirectional Data Flow**: Data flows down from page-level components to child UI components via props.
- **Routing**: Managed by `HashRouter`. This was a critical design choice to ensure **404-free navigation** when project is served from subdirectories or local file systems.
- **Theme Global State**: Implemented using a custom variable-based system controlled by the `ThemeToggle` component, affecting the `:root` scope globally.
- **Dynamic Meta Tags**: Page-specific SEO metadata is injected via the `SEO` component, ensuring each route has unique indexing properties.

## 4. Engineering Standards
- **Lazy Loading**: Route-based splitting using `React.lazy()` ensures that users only download the code they need for the current page.
- **Tree Shaking**: Lucide-React icons are imported individually to prevent bundle bloat.
- **Prop Logic**: Components like `FeatureCard` are agnostic of the data source, rendering purely based on the configuration objects passed from the `SERVICES` constant.
