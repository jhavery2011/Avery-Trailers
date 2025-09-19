import { EntrySkeletonType } from "contentful";

export type EntrySkeletonTypeWithId = EntrySkeletonType & {
  id: string;
  sys: {
    id: string;
    contentType?: { sys: { id: string } };
    type: string;
    locale: string;
  };
  fields: Record<string, unknown>;
};
