import Database from "better-sqlite3";
import { projectRoot } from '../config/paths.js';
import path from 'node:path';

export const db = new Database(path.join(projectRoot, 'src/database/game.db'));