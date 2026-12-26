# How to add a new article (no coding needed)

This guide is for adding a new article using only the GitHub website — no software to install.

## 1. Open the `_posts` folder

Go to the repository on github.com and open the `_posts` folder. This is where every article lives, one file per article.

## 2. Create a new file

Click **Add file → Create new file**.

For the file name, use this pattern:

```
YYYY-MM-DD-a-short-english-slug.md
```

- `YYYY-MM-DD` is today's date (or the date you want the article to appear as published), e.g. `2026-08-27`.
- The rest is a few English words describing the article, separated by dashes, e.g. `a-trip-to-crete`. This becomes part of the article's web address, so keep it short and in English — the article text itself will still be in Greek.
- The file must end in `.md`.

Example: `2026-08-27-a-trip-to-crete.md`

## 3. Copy the template

Open [`new-article-template.md`](new-article-template.md) in another tab, copy its entire contents, and paste it into the new file you just created.

## 4. Fill in the four fields at the top

That top section (between the two `---` lines) is called "front matter". Edit only the values, not the field names:

| Field | What to put there |
|---|---|
| `layout` | Leave as `post`. Don't change this. |
| `title` | The article's title, in Greek, in quotes. |
| `topic` | The category, written as its English slug. The available ones are the file names in the `_topics` folder, without `.md` (e.g. `_topics/travel.md` → `travel`). This decides where the article shows up: articles in the essays topic (`essays`) appear on the homepage and under "Τελευταία κείμενα"; every other topic appears only on its own category page. |
| `date` | Optional. Publication date and time, e.g. `2026-10-02 18:30` (Greek time). Without it, the date in the file name is used. |
| `excerpt` | A one- or two-sentence summary, in Greek, in quotes. Shown on the article cards (and on the homepage for essays), and used as the description in Google and link previews, so keep it under ~160 characters. |

If you later make a substantial edit to a published article, add `last_modified_at: 2026-11-05 10:00` (the edit's date and time) under `date`. Google and the sitemap then know the article was updated. Never leave it empty (`last_modified_at: ""`): either give a date or leave the line out.

## 5. Write the article

Below the second `---` line, delete the placeholder text and write your article in Greek. Leave a blank line between paragraphs. You can make text **bold** with `**bold**` or *italic* with `*italic*`.

## 6. Add an image (optional)

If you want to include a photo:
1. Go to the `assets/images` folder, click **Add file → Upload files**, and upload your image.
2. In your article, reference it like this: `![description](/assets/images/your-file-name.jpg)`. Write a short Greek description of what the image shows inside the square brackets (not the file name). Google and screen readers use it.

To add a caption (e.g. a description or the photo's source), write it on the line right below the image and make the whole line italic: `*Πηγή: Wikipedia*`. In Pages CMS, just type it under the image and press the italic button. It's shown smaller and centred under the image.

Tip: if the photo is very large (e.g. straight off a phone), resize it to around 2000px on the longest side before uploading. It'll load faster for readers and the page will still look great.

## 6b. Add a short video (optional)

A short clip plays in the article like a GIF: silently, on a loop, while it's on screen. Readers tap the speaker button for sound. Browsers never allow sound to start on its own.

**Before uploading** (uploads are limited to 20 MB):
- Keep it short (about 10–30 seconds) and give the file a descriptive name, e.g. `odos-agioy-stefanoy-vradi.mp4`. Phone names like `PXL_20261112_221812.mp4` reveal when it was filmed.
- On a computer, this one command shrinks it and removes all hidden data (location, phone model, dates):
  `ffmpeg -i original.mp4 -map 0:V:0 -map '0:a:0?' -map_metadata -1 -vf "scale=-2:720" -pix_fmt yuv420p -c:v libx264 -crf 23 -c:a aac -b:a 128k -movflags +faststart clean.mp4`
  (`scale=-2:720` is for horizontal clips; use `scale=720:-2` for vertical ones.)
- Remember the sound itself can give things away: voices, names, recognisable places.

The website also strips hidden data automatically after upload, but the file you upload stays in the site's public history. So clean it first.

**In Pages CMS:**
1. Go to **Βίντεο** and upload the clip.
2. In the article, switch the editor to **Source** mode and type, on its own line: `![short Greek description](/assets/videos/your-file-name.mp4)`
3. For a caption, write an italic line right below it, as for images.

The editor's preview shows a broken image for the video; that's expected. The published article plays it.

**Longer videos** belong on YouTube or Vimeo (choose **Unlisted** if you don't want them searchable). Click **Share → Embed** and paste the `<iframe …>` code into the article in Source mode.

## 7. Commit

Scroll to the bottom of the page. Under "Commit changes", write a short message (e.g. "Add article about Crete trip") and click **Commit changes directly to the `main` branch**.

That's it — GitHub Pages rebuilds the site automatically. An essay appears on the homepage and under "Τελευταία κείμενα"; any other article appears on its category page. Either way, within a minute or two.

## Adding a brand-new category

Categories are edited in Pages CMS under **Κατηγορίες** (see `README.md`). Ask whoever maintains the site before adding one.
