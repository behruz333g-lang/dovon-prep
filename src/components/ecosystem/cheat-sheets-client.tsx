"use client";

import * as React from "react";
import { BookMarked, Calculator, Check, Copy, Search, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { DesmosModal } from "@/components/bluebook/desmos-modal";
import { MathText } from "@/components/math/math-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DESMOS_TOP_20_HACKS,
  IELTS_TEMPLATES,
  MULTILEVEL_TEMPLATES,
  SAT_GOLDEN_GRAMMAR_RULES,
  SAT_MATH_FORMULAS,
} from "@/lib/content/cheat-sheets-data";
import { useI18n } from "@/lib/i18n/provider";

export function CheatSheetsClient({ activeExam }: { activeExam: string | null | undefined }) {
  const { t } = useI18n();
  const cs = t.portal.ecosystem.cheatSheets;

  const defaultTab =
    activeExam === "ielts"
      ? "ielts"
      : activeExam === "multilevel"
        ? "multilevel"
        : "sat-math";

  const [search, setSearch] = React.useState("");
  const [desmosOpen, setDesmosOpen] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const q = search.trim().toLowerCase();

  const filteredFormulas = React.useMemo(
    () =>
      SAT_MATH_FORMULAS.filter(
        (f) =>
          !q ||
          f.title.toLowerCase().includes(q) ||
          f.category.toLowerCase().includes(q) ||
          f.tip.toLowerCase().includes(q),
      ),
    [q],
  );

  const filteredDesmos = React.useMemo(
    () =>
      DESMOS_TOP_20_HACKS.filter(
        (d) =>
          !q ||
          d.title.toLowerCase().includes(q) ||
          d.expression.toLowerCase().includes(q) ||
          d.whenToUse.toLowerCase().includes(q) ||
          d.example.toLowerCase().includes(q),
      ),
    [q],
  );

  const filteredGrammar = React.useMemo(
    () =>
      SAT_GOLDEN_GRAMMAR_RULES.filter(
        (g) =>
          !q ||
          g.title.toLowerCase().includes(q) ||
          g.category.toLowerCase().includes(q) ||
          g.rule.toLowerCase().includes(q) ||
          g.trap.toLowerCase().includes(q),
      ),
    [q],
  );

  const filteredIelts = React.useMemo(
    () =>
      IELTS_TEMPLATES.filter(
        (item) =>
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.section.toLowerCase().includes(q) ||
          item.structure.some((s) => s.toLowerCase().includes(q)) ||
          item.phrases.some((p) => p.toLowerCase().includes(q)),
      ),
    [q],
  );

  const filteredMultilevel = React.useMemo(
    () =>
      MULTILEVEL_TEMPLATES.filter(
        (item) =>
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.section.toLowerCase().includes(q) ||
          item.structure.some((s) => s.toLowerCase().includes(q)) ||
          item.phrases.some((p) => p.toLowerCase().includes(q)),
      ),
    [q],
  );

  async function copyExpression(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      toast.success(cs.copied);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      toast.error("Unable to copy");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2.5 text-3xl font-semibold tracking-tight">
            <BookMarked className="size-7 text-primary" />
            <span>{cs.title}</span>
          </h1>
          <p className="mt-1 max-w-3xl text-muted-foreground">{cs.subtitle}</p>
        </div>

        <Button
          type="button"
          onClick={() => setDesmosOpen(true)}
          className="gap-2"
        >
          <Calculator className="size-4" />
          <span>{cs.openDesmosTry}</span>
        </Button>
      </div>

      <div className="relative max-w-xl">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={cs.searchPlaceholder}
          className="pl-9"
        />
      </div>

      <Tabs defaultValue={defaultTab} className="space-y-5">
        <TabsList className="flex h-auto flex-wrap justify-start gap-1">
          <TabsTrigger value="sat-math">{cs.tabSatMath}</TabsTrigger>
          <TabsTrigger value="sat-rw">{cs.tabSatRw}</TabsTrigger>
          <TabsTrigger value="ielts">{cs.tabIelts}</TabsTrigger>
          <TabsTrigger value="multilevel">{cs.tabMultilevel}</TabsTrigger>
        </TabsList>

        {/* TAB 1: SAT MATH & TOP 20 DESMOS HACKS */}
        <TabsContent value="sat-math" className="space-y-6">
          <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
            {filteredFormulas.map((f) => (
              <Card key={f.id} className="flex h-full flex-col justify-between">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline">{f.category}</Badge>
                  </div>
                  <CardTitle className="mt-1 text-lg">{f.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5 text-sm">
                  <div className="overflow-x-auto rounded-lg border bg-muted/30 p-3">
                    <MathText text={f.formula} />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <MathText text={f.tip} />
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-3">
            <h2 className="flex items-center gap-2 text-xl font-semibold">
              <Sparkles className="size-5 text-primary" />
              <span>Top 20 Digital SAT® Desmos Graphing Calculator Hacks</span>
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {filteredDesmos.map((hack) => {
                const keyId = `hack-${hack.id}`;
                const isCopied = copiedId === keyId;
                return (
                  <Card key={hack.id} className="flex flex-col justify-between">
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Badge variant="secondary" className="mb-1.5 font-mono">
                            #{hack.id}
                          </Badge>
                          <CardTitle className="text-base">
                            <MathText text={hack.title} />
                          </CardTitle>
                        </div>
                        <Button
                          type="button"
                          size="xs"
                          variant="outline"
                          onClick={() => setDesmosOpen(true)}
                          className="shrink-0 gap-1"
                        >
                          <Calculator className="size-3.5" />
                          <span>{cs.openDesmosTry}</span>
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2.5 text-xs">
                      <div className="flex items-center justify-between gap-2 rounded-lg border bg-muted/50 px-3 py-2 font-mono text-xs">
                        <code className="overflow-x-auto text-primary">{hack.expression}</code>
                        <Button
                          type="button"
                          size="icon-xs"
                          variant="ghost"
                          onClick={() => void copyExpression(keyId, hack.expression)}
                          aria-label={cs.copyExpr}
                        >
                          {isCopied ? (
                            <Check className="size-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="size-3.5 text-muted-foreground" />
                          )}
                        </Button>
                      </div>
                      <p className="text-foreground">
                        <MathText text={hack.whenToUse} />
                      </p>
                      <p className="text-muted-foreground">
                        <MathText text={hack.example} />
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </TabsContent>

        {/* TAB 2: 15 GOLDEN GRAMMAR & R&W RULES */}
        <TabsContent value="sat-rw">
          <div className="grid gap-4 md:grid-cols-2">
            {filteredGrammar.map((g) => (
              <Card key={g.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline">{g.category}</Badge>
                    <span className="font-mono text-xs text-muted-foreground">#{g.id}</span>
                  </div>
                  <CardTitle className="mt-1 text-lg">{g.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5 text-sm">
                  <p className="leading-relaxed">{g.rule}</p>
                  <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-2.5 text-xs text-amber-800 dark:text-amber-200">
                    <strong>SAT Trap:</strong> {g.trap}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* TAB 3: IELTS TEMPLATES */}
        <TabsContent value="ielts">
          <div className="grid gap-4 lg:grid-cols-2">
            {filteredIelts.map((item) => (
              <Card key={item.id}>
                <CardHeader>
                  <CardDescription>{item.section}</CardDescription>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <ol className="list-decimal space-y-1.5 pl-4 text-muted-foreground">
                    {item.structure.map((s, idx) => (
                      <li key={idx} className="text-foreground">
                        {s}
                      </li>
                    ))}
                  </ol>
                  <div className="space-y-1.5 rounded-lg border bg-muted/30 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      High-Band Phrasebook
                    </p>
                    <ul className="space-y-1 text-xs">
                      {item.phrases.map((p, idx) => (
                        <li key={idx}>• “{p}”</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* TAB 4: MULTILEVEL TEMPLATES */}
        <TabsContent value="multilevel">
          <div className="grid gap-4 lg:grid-cols-2">
            {filteredMultilevel.map((item) => (
              <Card key={item.id}>
                <CardHeader>
                  <CardDescription>{item.section}</CardDescription>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <ol className="list-decimal space-y-1.5 pl-4 text-muted-foreground">
                    {item.structure.map((s, idx) => (
                      <li key={idx} className="text-foreground">
                        {s}
                      </li>
                    ))}
                  </ol>
                  <div className="space-y-1.5 rounded-lg border bg-muted/30 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      B2–C1 Key Phrases
                    </p>
                    <ul className="space-y-1 text-xs">
                      {item.phrases.map((p, idx) => (
                        <li key={idx}>• “{p}”</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <DesmosModal open={desmosOpen} onClose={() => setDesmosOpen(false)} />
    </div>
  );
}
