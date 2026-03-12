import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_SITE_CONTENT, SiteContent } from "@shared/site-content";

type SiteContentContextType = {
  content: SiteContent;
  isLoading: boolean;
  reload: () => Promise<void>;
};

const SiteContentContext = createContext<SiteContentContextType>({
  content: DEFAULT_SITE_CONTENT,
  isLoading: true,
  reload: async () => {
    return;
  },
});

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [isLoading, setIsLoading] = useState(true);

  const loadContent = async () => {
    try {
      const response = await fetch("/api/content", { cache: "no-store" });
      if (!response.ok) {
        throw new Error("Failed to fetch content");
      }

      const payload = (await response.json()) as { content?: SiteContent };
      if (payload?.content) {
        setContent(payload.content);
      }
    } catch {
      setContent(DEFAULT_SITE_CONTENT);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadContent();
  }, []);

  const value = useMemo(
    () => ({
      content,
      isLoading,
      reload: loadContent,
    }),
    [content, isLoading],
  );

  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
