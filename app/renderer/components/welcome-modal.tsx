import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface WelcomeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function WelcomeModal({ open, onClose }: WelcomeModalProps) {
  const handleUnderstood = () => {
    // Mark app as initialized when user dismisses the modal
    ipcRenderer.invokeSetAppInitialized();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent
        className="max-w-[400px] w-[400px]"
        showCloseButton={false}
      >
        <DialogHeader className="text-right">
          <DialogTitle>التذكرة شغالة في الخلفية</DialogTitle>
          <DialogDescription className="text-base leading-relaxed text-balance pt-2">
            هتلاقيها في الـ menu bar فوق، وكل شوية هتظهرلك تذكرة. إنت اللي بتحدد
            كل قد إيه.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button onClick={handleUnderstood} className="w-full">
            تمام
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
