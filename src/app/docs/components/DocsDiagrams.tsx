import type { ReactNode } from "react";

function Figure({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <figure className="not-prose my-7 overflow-hidden rounded-xl border border-border bg-[#10100e]">
      <figcaption className="border-b border-border px-4 py-2.5 font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
        {title}
      </figcaption>
      <div className="p-4 sm:p-5">{children}</div>
    </figure>
  );
}

function NodeBox({
  x,
  y,
  w,
  h,
  kicker,
  title,
  lines,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  kicker: string;
  title: string;
  lines: string[];
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="10"
        fill="#171714"
        stroke="rgba(255,255,255,0.14)"
      />
      <text
        x={x + 16}
        y={y + 22}
        fill="#d25611"
        fontSize="10"
        fontFamily="IBM Plex Mono, ui-monospace, monospace"
        letterSpacing="1.2"
      >
        {kicker}
      </text>
      <text
        x={x + 16}
        y={y + 44}
        fill="#f4f1ea"
        fontSize="15"
        fontWeight="600"
        fontFamily="IBM Plex Sans, ui-sans-serif, sans-serif"
      >
        {title}
      </text>
      {lines.map((line, index) => (
        <text
          key={line}
          x={x + 16}
          y={y + 66 + index * 16}
          fill="rgba(244,241,234,0.68)"
          fontSize="11"
          fontFamily="IBM Plex Mono, ui-monospace, monospace"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

export function ArchitectureSplit() {
  return (
    <Figure title="Where each piece runs">
      <svg
        viewBox="0 0 760 250"
        role="img"
        aria-label="Houdry Agent on the desk talks to houdry serve, which sends work to houdry gpu register and Ollama"
        className="h-auto w-full"
      >
        <NodeBox
          x={16}
          y={58}
          w={200}
          h={128}
          kicker="DESK"
          title="Houdry Agent"
          lines={["Chat and files", "https://HOST:8080/v1"]}
        />
        <NodeBox
          x={280}
          y={28}
          w={210}
          h={188}
          kicker="CONTROL PLANE"
          title="houdry serve"
          lines={["HTTPS :8080", "Router and jobs", "Dashboard at /"]}
        />
        <NodeBox
          x={544}
          y={58}
          w={200}
          h={128}
          kicker="GPU HOST"
          title="gpu register"
          lines={["Stays READY", "Runs Ollama"]}
        />
        <path
          d="M216 122 H280"
          stroke="#d25611"
          strokeWidth="1.5"
          markerEnd="url(#arrow)"
        />
        <path
          d="M490 122 H544"
          stroke="#d25611"
          strokeWidth="1.5"
          markerEnd="url(#arrow)"
        />
        <text
          x={248}
          y={112}
          textAnchor="middle"
          fill="rgba(244,241,234,0.55)"
          fontSize="10"
          fontFamily="IBM Plex Mono, ui-monospace, monospace"
        >
          /v1
        </text>
        <text
          x={517}
          y={112}
          textAnchor="middle"
          fill="rgba(244,241,234,0.55)"
          fontSize="10"
          fontFamily="IBM Plex Mono, ui-monospace, monospace"
        >
          job
        </text>
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#d25611" />
          </marker>
        </defs>
      </svg>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Operators use Agent. Agent calls the control plane. The control plane
        picks a READY GPU. The GPU process runs the model and returns the answer.
      </p>
    </Figure>
  );
}

const FLOW = [
  { n: "01", title: "Prompt", body: "The operator writes in Agent." },
  { n: "02", title: "LAN call", body: "POST /v1/chat/completions, model auto." },
  { n: "03", title: "Route", body: "Fabric scores READY GPUs and the catalog." },
  { n: "04", title: "Infer", body: "That host runs Ollama." },
  { n: "05", title: "Reply", body: "The answer returns to Agent." },
] as const;

export function RequestFlow() {
  return (
    <Figure title="One request">
      <ol className="grid gap-2 md:grid-cols-5">
        {FLOW.map((step, index) => (
          <li
            key={step.n}
            className="relative rounded-lg border border-border bg-[#171714] px-3 py-3"
          >
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#d25611]">
              {step.n}
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">{step.title}</p>
            <p className="mt-1 text-[13px] leading-5 text-muted-foreground">{step.body}</p>
            {index < FLOW.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute top-1/2 -right-2 hidden h-px w-2 bg-[#d25611] md:block"
              />
            ) : null}
          </li>
        ))}
      </ol>
    </Figure>
  );
}

export function ProductRoles() {
  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border border-border">
      <div className="border-b border-border px-4 py-2.5 font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
        Who installs what
      </div>
      <ol className="divide-y divide-border">
        <li className="grid gap-3 px-4 py-4 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-6">
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#d25611] uppercase">
            GPU machine
          </p>
          <div>
            <p className="text-base font-semibold text-foreground">Houdry Fabric</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Install the <span className="font-mono text-foreground">houdry</span> CLI
              on the workstation that has the GPU. Then run{" "}
              <span className="font-mono text-foreground">houdry serve</span> and leave{" "}
              <span className="font-mono text-foreground">houdry gpu register</span>{" "}
              running.
            </p>
          </div>
        </li>
        <li className="grid gap-3 px-4 py-4 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-6">
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#d25611] uppercase">
            Desk
          </p>
          <div>
            <p className="text-base font-semibold text-foreground">Houdry Agent</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Install the desktop app on the laptop people use. Point it at{" "}
              <span className="break-all font-mono text-foreground">
                https://HOST:8080/v1
              </span>
              . Do not install Fabric on every laptop.
            </p>
          </div>
        </li>
      </ol>
    </div>
  );
}
