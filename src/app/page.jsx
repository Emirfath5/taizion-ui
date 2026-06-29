import {
  Button,
  Card,
  Badge,
  Input,
  Textarea,
  Spinner,
  Navbar,
  Modal,
  Tabs,
  StatsCard,
  SearchBar,
  SearchResult,
  CodeBlock,
  JsonViewer,
  Alert,
  Table,
} from "./index";

function App() {
  const links = [
    { href: "#buttons", label: "Buttons" },
    { href: "#forms", label: "Forms" },
    { href: "#data", label: "Data" },
  ];

  const tabs = [
    {
      value: "overview",
      label: "Overview",
      content: <p className="text-zinc-400">Taizion UI playground.</p>,
    },
    {
      value: "components",
      label: "Components",
      content: <p className="text-zinc-400">Reusable SaaS components.</p>,
    },
  ];

  const columns = [
    { key: "name", label: "Name" },
    { key: "status", label: "Status" },
    { key: "type", label: "Type" },
  ];

  const rows = [
    { name: "Button", status: "Ready", type: "Foundation" },
    { name: "Card", status: "Ready", type: "Foundation" },
    { name: "SearchBar", status: "Ready", type: "SaaS" },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar brand="Taizion UI" links={links} />

      <section className="mx-auto max-w-6xl px-5 py-14">
        <Badge tone="primary">v0.1.0</Badge>

        <h1 className="mt-4 text-5xl font-black tracking-tight">
          Taizion UI Playground
        </h1>

        <p className="mt-4 max-w-2xl text-zinc-400">
          A reusable React component system for SaaS dashboards, developer tools,
          AI products, and internal apps.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button>Get Started</Button>
          <Button variant="outline">View Components</Button>
          <Button variant="glass">Glass Button</Button>
        </div>
      </section>

      <section id="buttons" className="mx-auto grid max-w-6xl gap-5 px-5 py-8 md:grid-cols-3">
        <Card glass hover>
          <Badge tone="primary">Button</Badge>
          <h2 className="mt-4 text-2xl font-black">Button Variants</h2>
          <div className="mt-5 grid gap-3">
            <Button>Solid</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="glass">Glass</Button>
            <Button variant="danger">Danger</Button>
            <Button loading>Loading</Button>
          </div>
        </Card>

        <Card hover>
          <Badge tone="success">Card</Badge>
          <h2 className="mt-4 text-2xl font-black">Glass + Hover</h2>
          <p className="mt-3 text-zinc-400">
            Cards support glass styling and hover lift effects.
          </p>
        </Card>

        <Card>
          <Badge tone="warning">Badges</Badge>
          <div className="mt-5 flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge tone="primary">Primary</Badge>
            <Badge tone="success">Success</Badge>
            <Badge tone="warning">Warning</Badge>
            <Badge tone="danger">Danger</Badge>
          </div>
        </Card>
      </section>

      <section id="forms" className="mx-auto grid max-w-6xl gap-5 px-5 py-8 md:grid-cols-2">
        <Card>
          <h2 className="text-2xl font-black">Forms</h2>
          <div className="mt-5 grid gap-4">
            <Input placeholder="Project name" />
            <Textarea placeholder="Paste your error here..." />
            <Button>Submit</Button>
          </div>
        </Card>

        <Card>
          <h2 className="text-2xl font-black">Search</h2>
          <div className="mt-5 grid gap-4">
            <SearchBar placeholder="Search components..." />
            <SearchResult
              title="Button"
              description="Reusable button with variants, sizes, loading state, and icons."
              category="Foundation"
              severity="low"
              href="#"
            />
          </div>
        </Card>
      </section>

      <section id="data" className="mx-auto grid max-w-6xl gap-5 px-5 py-8 md:grid-cols-3">
        <StatsCard label="Components" value="25+" change="Phase 1–4" />
        <StatsCard label="Status" value="Alpha" change="Testing in StackLens" />
        <StatsCard label="License" value="MIT" change="Open source ready" />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8">
        <Card>
          <h2 className="text-2xl font-black">Tabs</h2>
          <div className="mt-5">
            <Tabs tabs={tabs} />
          </div>
        </Card>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-8 md:grid-cols-2">
        <Alert title="Info" tone="info">
          Taizion UI is still early. Test components before using them in production.
        </Alert>

        <Alert title="Success" tone="success">
          Phase 1, 2, 3, and 4 components are ready to preview.
        </Alert>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8">
        <Table columns={columns} rows={rows} />
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-8 md:grid-cols-2">
        <CodeBlock code={`<Button variant="glass">Analyze</Button>`} language="jsx" />

        <JsonViewer
          data={{
            name: "taizion-ui",
            version: "0.1.0",
            status: "alpha",
          }}
        />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8">
        <Modal
          title="Taizion Modal"
          description="Accessible modal powered by Radix UI."
          trigger={<Button variant="glass">Open Modal</Button>}
        >
          <p className="text-zinc-400">
            This modal can be reused in StackLens, Rofix, and future apps.
          </p>
        </Modal>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex items-center gap-3 text-zinc-400">
          <Spinner />
          <span>Spinner preview</span>
        </div>
      </section>
    </main>
  );
}

export default App;