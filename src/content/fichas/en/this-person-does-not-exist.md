---
titulo: "This Person Does Not Exist"
descripcion: "Website that shows a photo of a person who, according to its name, does not exist. Useful for internal mockups, but the domain is listed for sale."
actualizada: 2026-12-12
---

## What it is and what it's for

This Person Does Not Exist is a simple website: each time you load it, it shows the photo of **a human face** that,
according to its own name, does not exist. It asks for no data and no account. That is why people use it for
mockups, presentations or tests that need a profile picture without taking one from a real person.

It also has a sensitive use: a photo of someone who does not exist can help build fake profiles, used to deceive
people or impersonate someone. Know the tool, but use it only in internal test environments.

## Installation

Nothing to install. You use it in the browser at [thispersondoesnotexist.com](https://thispersondoesnotexist.com).
Each reload shows a new image.

## Practical example

You are mocking up the user profile of your test application, running at `http://localhost:3000`, and want to see
how a profile picture looks in the user list.

1. Open the site and reload the page until you get an image that suits the mockup.
2. Save the image **only in your local environment**, in your application's test folder. Do not upload it to a public
   server or a shared repository.
3. In the mockup, use the invented name `Ana Ejemplo` and the email `ana@example.com`, from the project's reserved
   sample data.
4. Before using the image in any other context, look for its license. The site does not state one.

## Requirements and limitations

- No account needed. The site is free to view.
- The site does not explain how it generates the images or what license they carry. For that reason, do not use them
  outside internal tests.
- According to its own page, the **domain is for sale**. The site could change hands, and who maintains it is
  uncertain.
- A photo that looks like a real person does not prove that it is one, and it does not prove it is invented unless
  you check.

## Common errors

- **The image changes every time you reload** → that is normal. Save the one you need in your test environment.
- **You want the same photo in another session** → the site does not let you return to a specific image. Save it in
  time.
- **You see a domain-for-sale notice** → it is an advertisement on the site itself. It does not affect the image, but
  it means the site's upkeep is not guaranteed.

## Alternatives

To generate complete identities, with name, address and phone, see Fake Name Generator. If you only need an avatar for
a mockup, a drawing or your own icon avoids the risk of using a photo of a person.
