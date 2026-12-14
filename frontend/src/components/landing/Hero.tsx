import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react";
import { defaultChain } from "@/config/chains";
import { ButtonRouterLink } from "@/components/ui/Button";
import { ProtocolDiagram } from "./ProtocolDiagram";

export function Hero() {
  return (
    <section className="mx-auto max-w-[1520px] px-5 pt-28 sm:px-8 sm:pt-32 lg:pt-36">
      <div className="grid items-center gap-10 lg:grid-cols-[0.83fr_1.17fr] xl:gap-16">
        <div>
          <p className="font-mono text-xs font-medium tracking-widest text-signal">BOT CHAIN / FAIL-SAFE VAULT</p>
          <h1 className="display mt-7 max-w-[12ch] text-[clamp(3.2rem,5.8vw,5.8rem)] leading-[0.96] tracking-[-0.055em]">
            A fallback for your agent’s treasury.
          </h1>
          <p className="mt-6 max-w-[43ch] text-base leading-relaxed text-text-dim sm:text-lg">
            Your agent checks in on a schedule. If its heartbeat stops and the timeout expires,
            anyone can send the vault’s funds to the recovery wallet you chose.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <ButtonRouterLink to="/app/new" variant="primary" size="lg" iconRight={<ArrowUpRight size={17} aria-hidden="true" />}>Create a vault</ButtonRouterLink>
            <a href="#how" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline underline-offset-4">How it works <ArrowDown size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="instrument min-w-0">
          <div className="instrument-heading"><span>Heartbeat simulator</span><i aria-hidden="true" /></div>
          <ProtocolDiagram />
        </div>
      </div>
      <dl className="hero-specs">
        <div><dt>Execution</dt><dd>Permissionless</dd></div>
        <div><dt>Timeout range</dt><dd>30s to 365d</dd></div>
        <div><dt>Network</dt><dd>{defaultChain.name}</dd></div>
      </dl>
    </section>
  );
}
