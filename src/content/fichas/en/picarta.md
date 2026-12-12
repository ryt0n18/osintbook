---
titulo: "Picarta"
descripcion: "AI tool that estimates where a photo was taken. Useful for checking what your own images reveal before you publish them. Use and risks."
actualizada: 2026-12-12
---

## What it is and what it's for

Picarta estimates where a photo was taken from its visual content: architecture, vegetation, signs and terrain. It does not
rely on metadata (EXIF), so it works even when the image has no embedded location. For each prediction it returns a city,
a country, coordinates and a confidence level.

Legitimate uses:

- **Checking your own image** before you publish it, to see which details give away where you are.
- Adding **geographic context** to a photo you have doubts about, always alongside other evidence.
- Learning image geolocation as part of training.

The risk is clear: the same tool could be used to work out where a person is from their photo. Use it on photos of your
own or on public images whose context you know.

## Installation

It is used through the website, `picarta.ai`. Without an account you get a preview; according to the website itself,
exact coordinates and the prediction map require signing up.

To use it from Python there is an official client:

```bash
pip install picarta
```

The API needs a token from your account. According to the official client README, the API is available only to business
accounts, on application. To check that the API responds without a token, you can request the list of supported regions
for a country. For example, for Italy:

```bash
curl -s https://api.picarta.ai/v1/admin1/IT
```

It returns a list of regions that begins like this: `{"admin1_regions":["Abruzzo","Basilicata","Calabria",…]}`.
It is a public query that does not send any image.

## Practical example

You want to know what a photo of your street reveals before you upload it to a social network. Steps:

1. Use one of your own photos, unedited, of a place you know well. That way you can measure whether the tool gets it right.
2. Upload it to the website, or pass it as a file to the Python client, setting the country if you know it. Limiting the
   country usually improves the result.
3. Review all the predictions, not just the first one, and compare city and country with reality.
4. If it gets it right, look at which detail made that possible: a sign, a facade, the type of vegetation. Blur it or crop
   the image before publishing.

No prediction is shown here: this page includes no results about anyone's photos.

## Requirements and limitations

- According to the website, coordinates and confidence levels require an account.
- According to its official README, the API is for business accounts.
- It gives an estimate, not a certainty. Accuracy varies a lot: it does better with streets, monuments and landscapes with
  recognisable features, and worse with interiors or skies.
- There is no independent, recent evaluation of its accuracy that can be cited here. Test it with photos whose location
  you know.

## Common errors

- **Gets the country right but not the city** → common with photos that have no local features. Lower the level of detail
  and cross-check with other clues.
- **API authentication error** → make sure the token belongs to your account and that your account has API access.
- **Inconsistent results** → try another shot of the same scene, or add a short hint about the type of place.

## Alternatives

To check a location without AI, compare the image with maps and street-level views such as OpenStreetMap or Google Earth.
To verify the time and orientation of a photo, SunCalc computes the sun's position for any place and date.
