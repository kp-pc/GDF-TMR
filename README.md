# Gokul Dairy TMR Optimizer Pro

An interactive, responsive, and scientifically grounded **Total Mixed Ration (TMR) Calculator** for dairy cattle. Built specifically for Indian dairy systems with integrated Ayurvedic herbal additives, and backed by VikingGenetics Jersey nutritional standards, NRC (National Research Council), and ICAR (Indian Council of Agricultural Research) guidelines.

## Features

1. **Custom Cow Profile Configurator**
   - Breed presets: **Jersey (VikingGenetics)**, **Holstein Friesian (HF)**, **Crossbred**, and **Indigenous (Desi)**.
   - Milking stages: **Early Lactation**, **Mid Lactation**, **Late Lactation**, **Dry/Transition Cow**, and **Heifer (8-21 months)**.
   - Computes live energy, protein, dry matter, and mineral targets dynamically based on body weight, milk yield, milk fat/SNF, and activity level.

2. **Automated TMR Balancing Engine**
   - Built-in heuristic linear solver that adjusts roughage, concentrates, cakes, and minerals dynamically in 500 iterations to match DMI, Crude Protein %, and Metabolizable Energy targets.
   - Clamps quantities to realistic physical stomach capacities and nutrition limits.

3. **Nutrient Tracking Dashboard**
   - Progress bar indicators showing deviation (low/balanced/high) from targets.
   - Roughage to Concentrate (R:C) ratio meter to monitor and prevent sub-acute rumen acidosis (SARA).
   - Live Somatic Cell Count (SCC) / mastitis risk checks through Ca:P and NDF% trackers.
   - Live feed cost estimator (INR, ₹ per cow per day).

4. **Ayurvedic Herbal Supplements**
   - Includes **Shatavari**, **Turmeric**, **Ginger**, and **Methi** with recommended dosages based on veterinary studies.
   - Helps dairy managers track costs and benefits of immunomodulators and natural galactagogues.

5. **Printable Mixing Matrix Sheet**
   - One-click print layout designed for farm supervisors and workers.
   - Displays feed weights scaled for 1 cow and for a 10-cow batch, along with physical mixing instructions.

---

## Nutritional Equations Used

### 1. Dry Matter Intake (DMI) Target
Balanced based on fat-corrected milk (FCM 4%):
$$\text{FCM (4\%)} = 0.4 \times \text{Milk Yield (L)} + 15.0 \times \text{Fat Yield (kg)}$$
$$\text{Lactating DMI Target} = (0.0185 \times \text{Body Weight}) + (0.305 \times \text{FCM})$$
*   *Appetite Adjustment:* Depressed by 8% in early lactation; increased by 5% in late lactation.
*   *Heifers:* 2.15% of Body Weight.
*   *Dry Cows:* 1.9% of Body Weight.

### 2. Metabolizable Energy (ME) Target
$$\text{Total ME (MJ/day)} = \text{Maintenance ME} + \text{Activity Allowance} + \text{Lactation ME} + \text{Pregnancy ME}$$
*   *Maintenance:* $0.485 \times \text{Body Weight}^{0.75}$ MJ/day.
*   *Activity:* +10% for semi-grazing, +25% for high grazing/pasture systems.
*   *Lactation:* $\text{Milk Yield} \times (1.63 + 0.4 \times \text{Fat\%} + 0.25 \times \text{SNF\%})$ MJ/day.
*   *Pregnancy:* +35 MJ/day for dry transition cows (fetal growth).

### 3. Crude Protein (CP) Target
*   *Maintenance:* $0.9 \times \text{Body Weight}$ grams/day.
*   *Lactation:* $88\text{g} \text{ (HF)} \text{ to } 95\text{g} \text{ (Jersey)} \times \text{Milk Yield}$ grams/day.
*   *Growth/Pregnancy:* +350g/day for dry cows, +280g/day for heifers.
*   *Target CP % of Diet:* $\frac{\text{Total CP (g)}}{\text{Target DMI (kg)} \times 10}\%$

---

## How to Run

Simply double click `index.html` to open the app directly in any web browser. 

No internet connection, build process, or external dependencies are required. All styling and logical solvers are written in clean, native CSS and Javascript.
