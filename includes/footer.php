<?php
/**
 * Shared site footer — include on every public page.
 * Plain PHP for shared hosting (iFastNet / cPanel compatible).
 */
if (!defined('APP_NAME')) {
    require_once __DIR__ . '/config.php';
}

$footer_year   = defined('APP_COPYRIGHT_YEAR') ? APP_COPYRIGHT_YEAR : date('Y');
$footer_author = defined('APP_AUTHOR') ? APP_AUTHOR : 'Desmond Liew';
$footer_app    = APP_NAME;
$footer_ver    = defined('APP_VERSION') ? APP_VERSION : '';
?>
<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-brand-line" aria-hidden="true"></div>
    <p class="footer-credit" data-i18n="footer">
      <?php echo htmlspecialchars('数据来源 Open-Meteo · ' . $footer_app . ($footer_ver !== '' ? ' v' . $footer_ver : ''), ENT_QUOTES, 'UTF-8'); ?>
    </p>
    <p class="footer-copyright">
      Copyright &copy; <?php echo htmlspecialchars($footer_year, ENT_QUOTES, 'UTF-8'); ?>
      <?php echo htmlspecialchars($footer_author, ENT_QUOTES, 'UTF-8'); ?>.
      All Rights Reserved.
    </p>
    <p class="footer-manual-link">
      <button type="button" class="footer-manual-btn" id="footerManualBtn" data-i18n="manualOpenBtn">Manual</button>
    </p>
  </div>
</footer>
