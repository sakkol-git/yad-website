import { forwardRef, type InputHTMLAttributes } from "react";

/**
 * A field people never see or reach by keyboard. Automated form fillers tend to
 * complete it, and the server rejects submissions where it is not empty.
 * With react-hook-form, spread `register("website")` onto it.
 */
export const Honeypot = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Honeypot(props, ref) {
    return (
      <div aria-hidden="true" className="absolute -left-[10000px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input {...props} ref={ref} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
    );
  },
);
