# Upstream and local changes

Upstream: zhitongblog/solomd. `main` mirrors it and is never edited. `local` is the
upstream release tag `v5.8.1` plus the MacPorts-only changes below, tagged `v5.8.1-local<NN>`.

| Change | Source | For upstream |
|---|---|---|
| Disable in-app updates (MacPorts owns upgrades) | ours | no |
| Usage telemetry off by default | ours | no |
| Remove tldraw (licence forbids production use); boards render read-only | ours | no |
| Install as "SoloMD (eejd)" with its own identifier, config and keychain entries | ours | no |
