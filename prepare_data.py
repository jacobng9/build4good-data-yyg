import csv
import json
import os

INPUT_CSV = "Meteorite_Landings.csv"
OUTPUT_JS = "curated_meteorites.js"

# How many of the absolute heaviest, crater-causing meteorites do we want in the game?
TOP_N_HEAVIEST = 150

def clean_data():
    if not os.path.exists(INPUT_CSV):
        print(f"Error: {INPUT_CSV} not found.")
        return

    all_valid_meteorites = []
    
    with open(INPUT_CSV, "r", encoding="utf-8") as infile:
        reader = csv.DictReader(infile)
        
        for row in reader:
            lat_str = row.get("reclat", "")
            lng_str = row.get("reclong", "")
            mass_str = row.get("mass (g)", "")
            fall = row.get("fall", "")
            
            # Skip rows missing vital info
            if not lat_str or not lng_str or not mass_str:
                continue
                
            try:
                lat = float(lat_str)
                lng = float(lng_str)
                mass = float(mass_str)
            except ValueError:
                continue
                
            # Skip default/missing 0,0 coords (these usually mean mapping errors)
            if lat == 0.0 and lng == 0.0:
                continue
                
            # Skip Antarctica finds. They are preserved on ice sheets, not giant impact craters in the dirt.
            if lat < -60.0:
                continue
                
            # Append everything initially to sort it later
            all_valid_meteorites.append({
                "name": row["name"],
                "mass": mass,
                "year": row.get("year", "Unknown").split("-")[0] if row.get("year") else "Unknown",
                "lat": lat,
                "lng": lng,
                "type": row.get("recclass", "Unknown"),
                "status": fall
            })

    # Sort the meteorites by descending mass to get the biggest geological impacts
    all_valid_meteorites.sort(key=lambda x: x["mass"], reverse=True)
    
    # Slice the list to keep only the absolute heaviest "Titan" meteorites
    titan_meteorites = all_valid_meteorites[:TOP_N_HEAVIEST]

    # Save as a JavaScript file so the browser can load it without CORS/Server issues
    js_content = f"const curatedMeteorites = {json.dumps(titan_meteorites, indent=2)};"
    
    with open(OUTPUT_JS, "w", encoding="utf-8") as outfile:
        outfile.write(js_content)
        
    print("=============================================")
    print("TITAN MODE ACTIVATED!")
    print(f"Total valid meteorites initially found: {len(all_valid_meteorites)}")
    print(f"Curated list sliced to the Top {TOP_N_HEAVIEST} Heaviest Impacts.")
    print(f"Thinnest meteorite in this list: {titan_meteorites[-1]['mass']:,.0f} grams.")
    print(f"Heaviest meteorite in this list: {titan_meteorites[0]['mass']:,.0f} grams ({titan_meteorites[0]['name']}).")
    print(f"Data saved to -> {OUTPUT_JS}")
    print("=============================================")

if __name__ == "__main__":
    clean_data()
