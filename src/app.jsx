import { ScrollArea } from '@base-ui/react/scroll-area';

const ROWS = 3000;

export function App({ head }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <title>Scroll Area hydration</title>
        {head}
        <style>{`
          body { font: 14px sans-serif; margin: 0 }
          .row { display: flex; gap: 8px; padding: 2px }
          .root { height: 200px; width: 240px }
          .viewport { height: 100% }
        `}</style>
      </head>
      <body>
        <ScrollArea.Root className="root">
          <ScrollArea.Viewport className="viewport">
            <ScrollArea.Content>
              {Array.from({ length: 40 }, (_, item) => (
                <div key={item}>Item {item}</div>
              ))}
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar>
            <ScrollArea.Thumb />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
        {Array.from({ length: ROWS }, (_, row) => (
          <div className="row" key={row}>
            <span>Row</span>
            <span>{row}</span>
          </div>
        ))}
      </body>
    </html>
  );
}
