# Masontail for Hermes installed

Enable it if you did not install with `--enable`:

```bash
hermes plugins enable masontail
```

Restart Hermes or the gateway after enabling.

In shared gateways, restrict `/masontail` to trusted users with Hermes slash-command access controls; runtime mode is process-local.

Commands:

- `/masontail [lite|full|ultra|off]`
- `/masontail-review [target]`
- `/masontail-audit [target]`
- `/masontail-debt`
- `/masontail-gain`
- `/masontail-help`

Bundled skills are available as `masontail:masontail`, `masontail:masontail-review`, `masontail:masontail-audit`, `masontail:masontail-debt`, `masontail:masontail-gain`, and `masontail:masontail-help`.
