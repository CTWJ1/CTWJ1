import { Button, Card } from "../../../components/ui";
import { useDataControls } from "../useDataControls";

export function DataControls() {
  const { download, deleteAll } = useDataControls();
  return (
    <Card className="space-y-3">
      <p className="font-semibold">Your data</p>
      <p className="text-sm text-stone-500">
        Everything you enter is stored only in this browser on this device. Nothing is sent to a server.
      </p>
      <Button variant="soft" full onClick={download}>Download my data (JSON)</Button>
      <Button variant="danger" full
        onClick={() => confirm("Permanently delete all check-ins, journal entries and feeds on this device?") && deleteAll()}>
        Delete all my data
      </Button>
    </Card>
  );
}
