---
titulo: "C2PA Verify"
descripcion: "Checks whether an image or video carries C2PA content credentials: its creator, the tool used and whether it was edited. Free, web or terminal."
actualizada: 2026-12-12
---

## What it is and what it's for

C2PA is a standard for attaching to a file a signed record of its origin and its edits, known as **content
credentials**. If a camera, an editing program or a service signs it, the file carries inside it who created it, with
which tool and what changes it went through.

The Content Authenticity Initiative's web verifier checks those signatures. For the terminal, the same project offers
**c2patool**, an open-source tool that reads and adds these records.

In an investigation it helps you to:

- See whether an image declares a **specific origin** (a camera, an editing program) and whether that record is signed.
- Check whether a photo passed through an editing tool that records its changes.
- Document a file with its credentials before sharing it as evidence.

Be careful about what it proves. Credentials existing does not guarantee that the scene is real; it only tells you who
signed the file. Their absence proves nothing either: they can be lost when an image is saved again or uploaded.

## Installation

**In the browser**: open [contentauthenticity.org/verify](https://www.contentauthenticity.org/verify) and upload the
file. Before uploading sensitive material, check on that page what happens to the file.

**In the terminal**:

- macOS: with Homebrew, `brew install c2patool`. The repository's installation section gives this command.
- Linux and Windows: download the prebuilt executable from the [releases page](https://github.com/contentauth/c2patool/releases)
  and put it in your `PATH`. If the system blocks it, give it execute permission.

Check the installation with `c2patool -V`.

## Practical example

You have a file and want to know whether it carries credentials. These are the commands and the real outputs from
version 0.29.1 for Linux x86_64, using the sample files from the repository itself:

```bash
c2patool -V
c2patool image.jpg
```

```text
c2patool 0.29.1
Error: No claim found
```

`image.jpg` is a sample file without credentials. The bundled sample `C.jpg` does carry a record. This is a shortened
part of the output of `c2patool C.jpg`:

```text
{
  "active_manifest": "contentauth:urn:uuid:5a08e472-974c-422e-b38a-d6c7326481a5",
  "claim_generator": "make_test_images/0.12.0 c2pa-rs/0.12.0",
  "signature_info": {
    "alg": "Ps256",
    "common_name": "C2PA Signer",
    "issuer": "C2PA Test Signing Cert"
  }
}
```

- `claim_generator` names the tool that produced the record.
- `signature_info` shows who signed and with which algorithm. Here the issuer is a test certificate, so it identifies no
  real person. In a real case, check the issuer and whether it is trusted.
- `No claim found` means the file has no credentials. It does not mean the image was manipulated.

## Requirements and limitations

- It is free. c2patool is licensed under Apache-2.0.
- It only reads the formats supported by the project's library; the list is in the repository.
- A screenshot of a signed image does not keep its credentials. Always look for the original file.
- A valid signature does not mean you should trust whoever issued it. You have to check the issuer.

## Common errors

- **`No claim found`** → the file has no credentials. This is a normal result, not proof of manipulation.
- **macOS blocks the executable** → follow Apple's documentation for opening apps from unidentified developers, as the
  repository indicates.
- **The terminal cannot find `c2patool`** → check that the executable sits in a folder included in your `PATH`.

## Alternatives

ExifTool reads classic metadata (camera, date, GPS) from many formats. To check the C2PA signature, use c2patool or the
web verifier: one shows what the file declares and the other checks whether that declaration is signed.
