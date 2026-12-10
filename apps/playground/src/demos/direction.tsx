import { Button } from "@konvotech/sutlac/components/button";
import { DirectionProvider } from "@konvotech/sutlac/components/direction";
import { Progress } from "@konvotech/sutlac/components/progress";
import { Switch } from "@konvotech/sutlac/components/switch";
import { Row } from "./row.js";

export function DirectionDemo() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="grid max-w-sm gap-4">
        <Row>
          <Button>متابعة</Button>
          <Button variant="outline">إلغاء</Button>
          <Switch defaultChecked aria-label="تفعيل" />
        </Row>
        <Progress value={40} aria-label="التقدم" />
      </div>
    </DirectionProvider>
  );
}
