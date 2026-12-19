# OpenDive for Windows · Microsoft Store packaging

| Channel | How an update reaches users |
| --- | --- |
| [GitHub releases](https://github.com/elreco/opendive/releases) | Desktop release downloads |
| [Microsoft Store](https://apps.microsoft.com/detail/9PC95D0GF9H9) | A separate MSIX submission and Microsoft certification |

## Build and inspect the package

The [Microsoft Store workflow](../../.github/workflows/store.yml) builds and unpacks an x64 MSIX for each stable GitHub release. The tag must match the version in `package.json` and the commit must be on main. Manual runs only build the package. The unsigned package appears under **Actions → Microsoft Store → Artifacts**. The Store delivers updates to Store installations after certification.

## Optional submission setup

Set the repository variables `MS_STORE_IDENTITY`, `MS_STORE_PUBLISHER` and `MS_STORE_DISPLAY_NAME` from the existing product. To enable submission, follow [Microsoft's Partner Center setup](https://learn.microsoft.com/en-us/windows/apps/publish/msstore-dev-cli/github-actions). Restrict the `microsoft-store` GitHub environment to protected release tags and store `AZURE_AD_TENANT_ID`, `SELLER_ID`, `AZURE_AD_APPLICATION_CLIENT_ID` and `AZURE_AD_APPLICATION_SECRET` as environment secrets. Only set the repository variable `MS_STORE_PUBLISH` to `true` after setup. Leaving it unset keeps submissions off. Pull requests never run the submission job.

The x64 MSIX contains OpenDive, the bundled [Cua Driver](../../docs/cua-driver.md) and an optional [Xbox Game Bar widget](https://learn.microsoft.com/en-us/xbox/game-bar/guide/pkg-manifest) for Windows desktop. Its Show and Stop arguments are fixed in the manifest. The widget opens or stops OpenDive. Desktop input still goes through Cua Driver. Opening the desktop app honors the automatic listening preference.

Use PowerShell 7 on Windows x64 with Visual Studio 2022 C++ and UWP tools and Windows SDK 10.0.26100.0. Run `npm ci` in the project root. The build downloads the [Game Bar SDK](https://www.nuget.org/packages/Microsoft.Gaming.XboxGameBar/7.3.2607010) from NuGet and verifies its checksum.

Supply the three product identity fields from Partner Center and a new output directory outside the repository.

```powershell
./packaging/store/Build.ps1 -Identity $packageName -Publisher $publisherCN -DisplayName $publisherDisplayName -OutputDirectory $newBuildPath
```

The build checks the packaged source files and extracts the unsigned MSIX using MakeAppx. Microsoft signs the Store release. Increase the application version before subsequent releases.

Run `npm run check` and `npm run smoke`. On a signed installation, choose **Skip for now** and type `label Hello`. Test **Win+G → Widgets → OpenDive** with the desktop app closed and running. Check Show, Stop, closing and reopening the widget, and the update and privacy links in the tray. Confirm that Show reuses the running instance.

See [Microsoft's distribution guide](https://learn.microsoft.com/en-us/xbox/game-bar/guide/distribution) for Store submission and Game Bar discovery.
