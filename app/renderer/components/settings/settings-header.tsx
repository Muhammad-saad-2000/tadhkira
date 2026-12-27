import { Button } from "@/components/ui/button";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Props {
  handleSave: () => void;
  showSave: boolean;
}

export default function SettingsHeader(props: Props) {
  const { handleSave, showSave } = props;

  return (
    <div className="border-b border-border bg-background">
      <nav className="flex items-center justify-between p-4 h-16 min-h-16">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-foreground">تذكرة</h1>
        </div>
        {showSave && (
          <div className="flex items-center">
            <Button variant="outline" onClick={handleSave}>
              حفظ
            </Button>
          </div>
        )}
      </nav>
      <div className="px-4 pb-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="general">عام</TabsTrigger>
          <TabsTrigger value="look">الشكل</TabsTrigger>
          <TabsTrigger value="texts">النصوص</TabsTrigger>
          <TabsTrigger value="hours">المواعيد</TabsTrigger>
        </TabsList>
      </div>
    </div>
  );
}
