// File-backed publik user store for the hosted web server. The file holds person keys: keep it out of git.
import { chmodSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import type { PublikStore, PublikUser } from "./publik.server.ts";

export function fileStore(file: string): PublikStore {
  let rows: Record<string, PublikUser> = {};
  try {
    if (existsSync(file)) rows = JSON.parse(readFileSync(file, "utf8")) as Record<string, PublikUser>;
  } catch {
    rows = {};
  }
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  const save = () => {
    const tmp = `${file}.${process.pid}.tmp`;
    writeFileSync(tmp, JSON.stringify(rows, null, 2), { mode: 0o600 });
    try {
      chmodSync(tmp, 0o600);
    } catch {
      // best effort on filesystems without POSIX modes
    }
    renameSync(tmp, file);
  };
  return {
    async get(userId) {
      const row = rows[userId];
      return row ? { ...row } : null;
    },
    async set(userId, user) {
      rows[userId] = { ...user };
      save();
    },
    async delete(userId) {
      if (userId in rows) {
        delete rows[userId];
        save();
      }
    },
  };
}
