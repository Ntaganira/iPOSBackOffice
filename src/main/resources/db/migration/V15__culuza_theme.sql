--
-- Project   : iPOS - Point of Sale, Stock and Back-Office
-- Package   : db.migration
-- File      : V15__culuza_theme.sql
-- Date      : 2026. 12. 28.
-- User      : Heritier NTAGANIRA
-- Desc      : Replaces the default Spiced Chai palette with Culuza navy and gold.
--

UPDATE shop_settings
SET theme_primary = '#F5A623',
    theme_secondary = '#0F234C',
    theme_background = '#F7F8FB',
    theme_surface = '#FFFFFF'
WHERE theme_primary = '#D47E30'
  AND theme_secondary = '#8D5A2B'
  AND theme_background = '#FDFBD4'
  AND theme_surface = '#FFFEF7';

ALTER TABLE shop_settings
    ALTER COLUMN theme_primary SET DEFAULT '#F5A623',
    ALTER COLUMN theme_secondary SET DEFAULT '#0F234C',
    ALTER COLUMN theme_background SET DEFAULT '#F7F8FB',
    ALTER COLUMN theme_surface SET DEFAULT '#FFFFFF';
