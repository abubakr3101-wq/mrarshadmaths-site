# Installs Comic Sans MS for the PDF maker on Linux (the cloud machine has no Comic Sans,
# so without this the PDFs silently fall back to a different, uglier font).
# Uses Microsoft's own core-fonts package. Run once per machine:  python3 tools/get-comic-sans.py
# Needs: pip install libarchive-c  (libarchive itself is usually already installed).
import os, subprocess, urllib.request, libarchive
url = "https://downloads.sourceforge.net/corefonts/comic32.exe"
data = urllib.request.urlopen(url).read()
dest = os.path.expanduser("~/.fonts"); os.makedirs(dest, exist_ok=True)
with libarchive.memory_reader(data[data.find(b"MSCF\0\0\0\0"):]) as cab:
    for e in cab:
        if e.pathname.lower().endswith(".ttf"):
            open(os.path.join(dest, e.pathname), "wb").write(b"".join(e.get_blocks()))
subprocess.run(["fc-cache", "-f"])
print(subprocess.run(["fc-match", "Comic Sans MS"], capture_output=True, text=True).stdout)
