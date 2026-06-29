"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";

export function MobileDrawer({ links = [], brand = "Taizion" }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button className="rounded-xl border border-zinc-800 bg-zinc-950 p-2 text-white md:hidden">
          <Menu size={20} />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />

        <Dialog.Content className="fixed right-0 top-0 z-50 h-full w-[82%] max-w-sm border-l border-zinc-800 bg-black p-5 text-white">
          <div className="mb-6 flex items-center justify-between">
            <Dialog.Title className="font-black">{brand}</Dialog.Title>

            <Dialog.Close asChild>
              <button className="rounded-lg border border-zinc-800 p-2">
                <X size={18} />
              </button>
            </Dialog.Close>
          </div>

          <div className="grid gap-2">
            {links.map((link) => (
              <Dialog.Close asChild key={link.href}>
                <a
                  href={link.href}
                  className="rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 font-bold text-zinc-300"
                >
                  {link.label}
                </a>
              </Dialog.Close>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}