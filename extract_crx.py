import os
import glob
import struct
import zipfile
from crx_unpack import unpack, BadCrxHeader

def find_crx_files():
    return glob.glob("*.crx")

def list_crx_files(files):
    print("CRX files found:")
    for idx, f in enumerate(files, start=1):
        print(f"{idx}: {f}")

def get_selection(max_index):
    selection = input("Enter numbers of files to extract (e.g. 1 3 4): ")
    try:
        indices = [int(x) for x in selection.split()]
        indices = [i for i in indices if 1 <= i <= max_index]
        if not indices:
            raise ValueError
        return sorted(set(indices))
    except ValueError:
        print("Invalid input. Please enter valid numbers separated by spaces.")
        return get_selection(max_index)

def crx_to_zip(crx_path, zip_path):
    with open(crx_path, 'rb') as f:
        magic = f.read(4)
        if magic != b'Cr24':
            raise ValueError(f"Not a CRX file: {crx_path}")
        version = struct.unpack('<I', f.read(4))[0]
        header_len = struct.unpack('<I', f.read(4))[0]
        f.seek(12 + header_len)
        with open(zip_path, 'wb') as z:
            z.write(f.read())

def extract_manual(crx_path, out_dir):
    zip_path = out_dir + '.zip'
    crx_to_zip(crx_path, zip_path)
    with zipfile.ZipFile(zip_path, 'r') as z:
        z.extractall(out_dir)
    os.remove(zip_path)

def extract_files(files, selections):
    for i in selections:
        crx_path = files[i-1]
        base = os.path.splitext(crx_path)[0]
        out_dir = base
        print(f"Extracting '{crx_path}' to '{out_dir}/'")
        try:
            unpack(crx_path, out_dir)
        except BadCrxHeader:
            print(f"Fallback to manual extraction for CRX3: {crx_path}")
            extract_manual(crx_path, out_dir)
        print(f"Done extracting '{crx_path}'")

def main():
    files = find_crx_files()
    if not files:
        print("No .crx files found in the current directory.")
        return
    list_crx_files(files)
    selections = get_selection(len(files))
    extract_files(files, selections)

if __name__ == "__main__":
    main()
