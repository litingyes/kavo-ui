import { TabsContent } from './content';
import { TabsList } from './list';
import { TabsRoot } from './root';
import { TabsTrigger } from './trigger';

export { TabsContext, useTabsContext, sanitizeTabsId } from './context';
export type {
  TabsActivationMode,
  TabsContextValue,
  TabsDirection,
  TabsOrientation,
} from './context';
export { TabsRoot, type TabsRootProps } from './root';
export { TabsList, type TabsListProps } from './list';
export { TabsTrigger, type TabsTriggerProps } from './trigger';
export { TabsContent, type TabsContentProps } from './content';

export const Tabs = {
  Root: TabsRoot,
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
};
