{
  pkgs,
  lib,
  config,
  ...
}:
{
  # devenv.sh/packages/
  packages = [ pkgs.pnpm ];

  # Nuxt is not available as a Nix package; install it as a project dependency with pnpm.

  # devenv.sh/languages/
  languages = {
    typescript.enable = true;
  };

  # devenv.sh/services/
  services = {
    postgres.enable = true;
  };

  dotenv.disableHint = true;

  # See full reference at https://devenv.sh/reference/options/
}
