import { Link } from "react-router-dom";
import { ROUTES } from "../../app/routes";

export function Disclaimer() {
  return (
    <p className="text-xs text-stone-500 leading-relaxed">
      Baby Bump GO is for support and personal tracking. It doesn't diagnose or give medical advice and isn't a
      replacement for professional care. If you're in crisis,{" "}
      <Link to={ROUTES.support} className="underline">get help now</Link>.
    </p>
  );
}
