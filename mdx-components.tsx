import type { MDXComponents } from "mdx/types";
import { Metrics, Note, Pipeline } from "@/components/Pipeline";

const components: MDXComponents = {
  Pipeline,
  Metrics,
  Note,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
