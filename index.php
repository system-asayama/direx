<?php

// comment out the following two lines when deployed to production
define('YII_ENV', ($env = getenv('YII_ENV')) !== false ? $env : 'prod');

if (YII_ENV == 'dev') {
    defined('YII_DEBUG') || define('YII_DEBUG', true);
}

require __DIR__ . '/../vendor/autoload.php';
require __DIR__ . '/../vendor/yiisoft/yii2/Yii.php';

require __DIR__ . '/../config/bootstrap.php';
$config = require __DIR__ . '/../config/web.php';

(new yii\web\Application($config))->run();
