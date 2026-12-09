<?php
    $erreur = '';
    
    if (isset($_POST ['identifiant'])) {
        if (($_POST['identifiant'] == 'marie' && $_POST['motdepasse'] == 'divin2026') || ($_POST['identifiant'] == 'clara' && $_POST ['motdepasse'] == 'clara2026')) {
            header('Location:accueil.html');
            exit;
        } else {
            $erreur = "Identifiant ou mot de passe incorrect.";
        }
    }
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Connexion - Divin'app</title>
    <link rel="stylesheet" href="style.css">
</head>
<body class="page">
    <div class="screen screen--login">
        <main class="login">
            <div class="login__logo">Logo</div>

            <form class="login__form" action="connexion.php" method="post">

                <?php
                <?php if ($ereur !='') { ?>
                    <p class="login__input"><?= $erreur ?></p>
                <?php } ?>

                <input class="login__input" type="text" name="identifiant"
                       placeholder="Identifiant" autocomplete="username" aria-label="Identifiant">
                <input class="login__input" type="password" name="motdepasse"
                       placeholder="Mot de passe" autocomplete="current-password" aria-label="Mot de passe">
                <button type="submit" class="login__button">Se connecter</button>
            </form>

            <div class="login__links">
                <a href="accueil.html" class="login__link">Créer un compte</a>
                <a href="#" class="login__link login__link--small">Mot de passe oublié ?</a>
            </div>

            <a href="accueil.html" class="login__link login__link--guest">Continuer sans compte</a>
        </main>
    </div>
</body>
</html>
