import * as migration_20261223_121121_initial from './20261223_121121_initial';
import * as migration_20261223_123642_legacy_content from './20261223_123642_legacy_content';
import * as migration_20261223_124538_legacy_category from './20261223_124538_legacy_category';
import * as migration_20261229_085917_media_object_key from './20261229_085917_media_object_key';

export const migrations = [
  {
    up: migration_20261223_121121_initial.up,
    down: migration_20261223_121121_initial.down,
    name: '20261223_121121_initial',
  },
  {
    up: migration_20261223_123642_legacy_content.up,
    down: migration_20261223_123642_legacy_content.down,
    name: '20261223_123642_legacy_content',
  },
  {
    up: migration_20261223_124538_legacy_category.up,
    down: migration_20261223_124538_legacy_category.down,
    name: '20261223_124538_legacy_category',
  },
  {
    up: migration_20261229_085917_media_object_key.up,
    down: migration_20261229_085917_media_object_key.down,
    name: '20261229_085917_media_object_key'
  },
];
