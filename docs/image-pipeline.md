# Image pipeline

How lesson photos are made, stored and added. Replaces the image sections of the old plan docs.

## Where images live
- **Masters** (original 1254 x 1254 PNGs): outside the repo, in the project files
  (`local-archive/images/masters/<subject>/<item>.png`, with `image-map.csv`). Never commit masters.
- **Web copies** (512 x 512 PNG): `assets/images/<subject>/<item>.png` and `assets/images/common/`.
- **Small copies** (WebP, same size and name, made from the web copy): `assets/images/<subject>/<item>.webp`.
  The site shows these (about 22 KB each instead of about 277 KB). The PNG stays beside it, untouched, and is used
  automatically when a small copy is missing or a browser cannot show WebP (`js/lessons/kit.js`).
- **Transparent copies** (planned): `assets/images-transparent/<subject>/<item>.png`, kept separate
  until tested on phone, iPad and desktop. None exist yet.
- Names: lowercase, hyphens (`bell-pepper.png`). One item per photo.
- Do not delete, rename or overwrite files in `assets/images/` without Abhi's OK.

## Making a new photo
Base prompt (every image):

> Realistic photograph of a single [ITEM], full body, centred on a pure white background, soft natural
> studio lighting, no shadows on the background, high detail, clean and simple, children's educational
> book style. Square 1:1 image. Leave a clear white margin around the whole subject so nothing touches
> the edges. Only one [ITEM]. No text, no labels, no logos, no watermark, no people, no hands.

Add for animals and birds:

> Calm, friendly pose, mouth closed, standing side-on or in a three-quarter view, looking gentle.
> No teeth showing, no claws out, no prey, no blood, no other animals.

Add for long objects (train, rocket, cucumber):

> Show the whole object at a slight diagonal angle so it fits the square frame with a margin on every side.

## Checks before accepting
Extra legs or odd hooves, stray text, anything frightening, more than one item, and the rubric
(`docs/pedagogy-rubric.md`): no pig, no pork/beef, fierce predators Blossom/Bloom only.

## Steps
1. Abhi generates the master and saves it to the project files.
2. Claude makes the 512 px web copy (and a transparent copy when that work starts), shows a contact sheet.
3. Abhi approves; Claude makes the small copies and commits both on a branch:
   `python3 /mnt/project-files/tools/make-webp.py <repo folder>` makes every copy that is missing or older than its PNG
   (it never changes a PNG); the same command with `--check` lists pictures that still need one. The script needs
   Python with Pillow on the machine that runs it and is kept in the project files, not in the repo. Lesson code
   keeps naming pictures without an ending (`pic('fruits/apple')`), so nothing else changes.

## Known issues (13 Dec 2026)
- `vegetables/potato.png` shows two potatoes: regenerate.
- `farm-animals/pig.png` stays unused (rubric). `camel.png` exists on `bus/farm-animals`, not yet on main.
- No subject photo has a transparent background yet.
