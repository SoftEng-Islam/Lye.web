import { defineStore } from 'pinia'
import OilsAPIJsonFile from '~/data/oilsArray'

export interface SoapProperties {
	Hardness: number
	Cleansing: number
	Conditioning: number
	Bubbly: number
	Creamy: number
	Iodine: number
	INS: number
	Lauric: number
	Myristic: number
	Palmitic: number
	Stearic: number
	Ricinoleic: number
	Oleic: number
	Linoleic: number
	Linolenic: number
	Saturated: number
	MonoUnsaturated: number
	PolyUnsaturated: number
}

export interface Oil {
	Name: string
	weight?: number
	NaOH: number
	KOH: number
	Hardness: number
	Cleansing: number
	Condition: number
	Bubbly: number
	Creamy: number
	Iodine: number
	INS: number
	Lauric: number
	Myristic: number
	Palmitic: number
	Stearic: number
	Ricinoleic: number
	Oleic: number
	Linoleic: number
	Linolenic: number
	Saturated?: number
}

interface HeaderOptions {
	typeOfLye: string
	lyePurity: number
	weightOfOilsValue: number
	weightOfOilsUnit: string
	water: {
		selected: number
		waterAsOfOils: number
		lyeConcentration: number
		WaterToLyeRatio: {
			water: number
			lye: number
		}
	}
	superFat: number
	fragrance: {
		value: number
		frWeight: string
	}
}

interface OilPropertiesState {
	Name: string
	Hardness: number
	Cleansing: number
	Condition: number
	Bubbly: number
	Creamy: number
	Iodine: number
	INS: number
	Lauric: number
	Myristic: number
	Palmitic: number
	Stearic: number
	Ricinoleic: number
	Oleic: number
	Linoleic: number
	Linolenic: number
}

interface RecipeTotal {
	weightLye: number
	weightWater: number
	weightOils: number
	FragranceWeight: number
}

const emptySoapProperties = (): SoapProperties => ({
	Hardness: 0,
	Cleansing: 0,
	Conditioning: 0,
	Bubbly: 0,
	Creamy: 0,
	Iodine: 0,
	INS: 0,
	Lauric: 0,
	Myristic: 0,
	Palmitic: 0,
	Stearic: 0,
	Ricinoleic: 0,
	Oleic: 0,
	Linoleic: 0,
	Linolenic: 0,
	Saturated: 0,
	MonoUnsaturated: 0,
	PolyUnsaturated: 0,
})

export const useOilStore = defineStore('oilStore', () => {
	const Oils = ref<Oil[]>(OilsAPIJsonFile as Oil[])
	const headerOptions = ref<HeaderOptions>({
		typeOfLye: 'NaOH',
		lyePurity: 100,
		weightOfOilsValue: 0,
		weightOfOilsUnit: 'Grams',
		water: {
			// The selected option
			selected: 0,
			// Typical range for waterAsOfOils:
			//-  30–38% of oils (most calculators default to ~33%).
			waterAsOfOils: 32,
			// Typical range for lyeConcentration :
			//- 28% to 40%
			//-- Low concentration = more water (slower trace)
			//-- High concentration = less water (faster trace)
			lyeConcentration: 33,
			WaterToLyeRatio: {
				water: 2,
				lye: 1,
			},
		},
		superFat: 5,
		fragrance: {
			value: 31.25,
			frWeight: 'g/Kg',
		},
	})
	const OilProperties = ref<OilPropertiesState>({
		Name: 'Oil Name',
		Hardness: 0,
		Cleansing: 0,
		Condition: 0,
		Bubbly: 0,
		Creamy: 0,
		Iodine: 0,
		INS: 0,
		Lauric: 0,
		Myristic: 0,
		Palmitic: 0,
		Stearic: 0,
		Ricinoleic: 0,
		Oleic: 0,
		Linoleic: 0,
		Linolenic: 0,
	})
	const RecipeTotal = ref<RecipeTotal>({
		weightLye: 0,
		weightWater: 0,
		weightOils: 0,
		FragranceWeight: 0,
	})
	const AddedOils = ref<Oil[]>([])
	const soapProperties = ref<SoapProperties>(emptySoapProperties())

	const getTypeOfLye = computed(() => headerOptions.value.typeOfLye)
	const getRecipeTotal = computed(() => RecipeTotal.value)
	const getSoapProperties = computed(() => soapProperties.value)

	function setTypeOfLye(value: string): void {
		if (['NaOH', 'KOH', 'KOH70'].includes(value)) {
			headerOptions.value.typeOfLye = value

			// Set default purity based on type
			if (value === 'NaOH') headerOptions.value.lyePurity = 100
			else if (value === 'KOH') headerOptions.value.lyePurity = 90
			else if (value === 'KOH70') headerOptions.value.lyePurity = 70

			RecipeTotal.value.weightLye = 0

			AddedOils.value.forEach((oi: Oil) => {
				if (headerOptions.value.typeOfLye === 'NaOH') {
					const NaOH: number = (oi.weight ?? 0) * oi.NaOH
					RecipeTotal.value.weightLye += parseInt(NaOH.toFixed(0))
				} else {
					// For KOH and KOH70, we use KOH SAP value
					RecipeTotal.value.weightLye += parseInt(((oi.weight ?? 0) * oi.KOH).toFixed(0))
				}
			})
			// Trigger full recalculation to apply purity and water settings
			calcLye()
		}
	}

	function ClickedOil(selectedOil: Oil) {
		if (AddedOils.value.includes(selectedOil) === false) {
			selectedOil['weight'] = 0
			AddedOils.value.push(selectedOil)
		}
	}

	function showTheInfo(selectedOil: Oil): void {
		OilProperties.value = selectedOil as unknown as OilPropertiesState
	}

	function setWaterLyePercent(whichOption: number, valueTwo: number | object): void {
		// whichOption: must be on of three value and they are 0,1,2
		// ---------------------
		//- 0: waterPerOils
		// ---------------------
		//==== Definition:
		//----- Water is calculated as a percentage of total oils.
		//==== Formula: Water = Oil Weight × (Water % / 100)
		//==== Example:
		//----- Oil weight = 1000 g
		//----- Water% = 33%
		//----- Water = 1000 × 0.33 = 330 g
		// ---------------------
		//- 1: lyeConcentration
		// ---------------------
		//==== Definition:
		//----- Percentage of NaOH (lye) in the total lye solution.
		//==== Formula:
		//----- Lye Concentration = NaOH / (NaOH + Water)
		//----- Rearranged to find water:
		//------ Water = (NaOH / Lye Concentration) − NaOH
		//==== Example:
		//----- NaOH needed = 140 g
		//----- Target concentration = 33% (0.33)
		//----- Water = (140 / 0.33) − 140
		//----- Water = 424.24 − 140
		//----- Water = **284.24 g**
		// ---------------------
		//- 2: Water: Lye Ratio
		// ---------------------

		if (whichOption == 0) {
			headerOptions.value.water.waterAsOfOils = valueTwo as number
		} else if (whichOption == 1) {
			headerOptions.value.water.lyeConcentration = valueTwo as number
		} else {
			const getTheObject: { water: number; lye: number } = valueTwo as {
				water: number
				lye: number
			}
			if (getTheObject.water) {
				headerOptions.value.water.WaterToLyeRatio.water = getTheObject.water
			}
			if (getTheObject.lye) {
				headerOptions.value.water.WaterToLyeRatio.lye = getTheObject.lye
			}
		}

		// Update the selected option so subsequent recalcs use the right method
		headerOptions.value.water.selected = whichOption

		// Calculate water based on the selected method
		// 0: Water as % of Oils
		if (headerOptions.value.water.selected === 0) {
			RecipeTotal.value.weightWater =
				(RecipeTotal.value.weightOils / 100) * headerOptions.value.water.waterAsOfOils
		}
		// 1: Lye Concentration
		// Water = (TotalLye / (Concentration/100)) - TotalLye
		else if (headerOptions.value.water.selected === 1) {
			const concentration = headerOptions.value.water.lyeConcentration / 100
			if (concentration > 0 && concentration < 1) {
				RecipeTotal.value.weightWater =
					RecipeTotal.value.weightLye / concentration - RecipeTotal.value.weightLye
			}
		}
		// 2: Water:Lye Ratio
		// Water = LyeWeight * (WaterRatio / LyeRatio)
		else if (headerOptions.value.water.selected === 2) {
			const ratio = headerOptions.value.water.WaterToLyeRatio
			if (ratio.lye > 0) {
				RecipeTotal.value.weightWater = RecipeTotal.value.weightLye * (ratio.water / ratio.lye)
			}
		}

		// Round to nearest integer for consistency
		RecipeTotal.value.weightWater = Math.round(RecipeTotal.value.weightWater)
	}

	function calcLye(): void {
		RecipeTotal.value.weightOils = 0
		RecipeTotal.value.weightLye = 0
		AddedOils.value.forEach((oi: Oil) => {
			const weight = oi.weight ?? 0
			if (headerOptions.value.typeOfLye === 'NaOH') {
				const NaOH = weight * oi.NaOH
				RecipeTotal.value.weightLye += parseInt(NaOH.toFixed(0))
			} else {
				// Both KOH and KOH70 use the KOH SAP value initially
				RecipeTotal.value.weightLye += parseInt((weight * oi.KOH).toFixed(0))
			}
			RecipeTotal.value.weightOils += parseInt(weight.toFixed(0))
		})

		// Apply Lye Purity Adjustment
		// Formula: Adjusted Lye = Pure Lye / (Purity / 100)
		if (headerOptions.value.lyePurity > 0 && headerOptions.value.lyePurity < 100) {
			RecipeTotal.value.weightLye =
				RecipeTotal.value.weightLye / (headerOptions.value.lyePurity / 100)
		}

		// Apply SuperFat Discount
		if (headerOptions.value.superFat > 0) {
			RecipeTotal.value.weightLye =
				((100 - headerOptions.value.superFat) / 100) * RecipeTotal.value.weightLye
		}

		// Recalculate water based on the currently selected method
		// We pass the current value of the selected method to trigger the calculation logic
		const selected = headerOptions.value.water.selected
		let value: number | object = 0

		if (selected === 0) value = headerOptions.value.water.waterAsOfOils
		else if (selected === 1) value = headerOptions.value.water.lyeConcentration
		else if (selected === 2) value = headerOptions.value.water.WaterToLyeRatio

		setWaterLyePercent(selected, value)
	}

	function RemoveOils(OilToRemove: Oil): void {
		if (AddedOils.value.includes(OilToRemove) === true) {
			AddedOils.value = AddedOils.value.filter((o: Oil) => {
				return o != OilToRemove
			})
			calcLye()
		}
	}

	function getProperties(): void {
		soapProperties.value = emptySoapProperties()
		AddedOils.value.forEach((ele: Oil) => {
			const weight = ele.weight ?? 0
			soapProperties.value.Hardness += Math.round(
				(ele.Hardness * ((weight * 100) / RecipeTotal.value.weightOils)) / 100,
			)
			soapProperties.value.Cleansing += Math.round(
				(ele.Cleansing * ((weight * 100) / RecipeTotal.value.weightOils)) / 100,
			)
			soapProperties.value.Conditioning += Math.round(
				(ele.Condition * ((weight * 100) / RecipeTotal.value.weightOils)) / 100,
			)
			soapProperties.value.Bubbly += Math.round(
				(ele.Bubbly * ((weight * 100) / RecipeTotal.value.weightOils)) / 100,
			)
			soapProperties.value.Creamy += Math.round(
				(ele.Creamy * ((weight * 100) / RecipeTotal.value.weightOils)) / 100,
			)
			soapProperties.value.Iodine += Math.round(
				(ele.Iodine * ((weight * 100) / RecipeTotal.value.weightOils)) / 100,
			)
			soapProperties.value.INS += Math.round(
				(ele.INS * ((weight * 100) / RecipeTotal.value.weightOils)) / 100,
			)
			soapProperties.value.Lauric += Math.round(
				(ele.Lauric * ((weight * 100) / RecipeTotal.value.weightOils)) / 100,
			)
			soapProperties.value.Myristic += Math.round(
				(ele.Myristic * ((weight * 100) / RecipeTotal.value.weightOils)) / 100,
			)
			soapProperties.value.Palmitic += Math.round(
				(ele.Palmitic * ((weight * 100) / RecipeTotal.value.weightOils)) / 100,
			)
			soapProperties.value.Stearic += Math.round(
				(ele.Stearic * ((weight * 100) / RecipeTotal.value.weightOils)) / 100,
			)
			soapProperties.value.Ricinoleic += Math.round(
				(ele.Ricinoleic * ((weight * 100) / RecipeTotal.value.weightOils)) / 100,
			)
			soapProperties.value.Oleic += Math.round(
				(ele.Oleic * ((weight * 100) / RecipeTotal.value.weightOils)) / 100,
			)
			soapProperties.value.Linoleic += Math.round(
				(ele.Linoleic * ((weight * 100) / RecipeTotal.value.weightOils)) / 100,
			)
			soapProperties.value.Linolenic += Math.round(
				(ele.Linolenic * ((weight * 100) / RecipeTotal.value.weightOils)) / 100,
			)
			soapProperties.value.Saturated += Math.round(
				((ele.Saturated ?? 0) * ((weight * 100) / RecipeTotal.value.weightOils)) / 100,
			)
		})
	}

	function AddedOilsWeight(OilName: string, OilWeight: number): void {
		RecipeTotal.value.weightLye = 0
		RecipeTotal.value.weightOils = 0
		RecipeTotal.value.FragranceWeight = 0

		AddedOils.value.forEach((oi: Oil): void => {
			if (OilName === oi.Name) {
				oi.weight = OilWeight
			}
			if (headerOptions.value.typeOfLye === 'NaOH') {
				const NaOH: number = (oi.weight ?? 0) * oi.NaOH

				RecipeTotal.value.weightLye += parseInt(NaOH.toFixed(0))
			} else {
				RecipeTotal.value.weightLye += parseInt(((oi.weight ?? 0) * oi.KOH).toFixed(0))
			}
			RecipeTotal.value.weightOils += parseInt((oi.weight ?? 0).toFixed(0))
		})
		RecipeTotal.value.FragranceWeight = Math.round(
			(((RecipeTotal.value.weightOils / 100) * headerOptions.value.fragrance.value) / 1000) * 100,
		)
		// Recalculate water based on the currently selected method, similar to calcLye
		const selected = headerOptions.value.water.selected
		let value: number | object = 0

		if (selected === 0) value = headerOptions.value.water.waterAsOfOils
		else if (selected === 1) value = headerOptions.value.water.lyeConcentration
		else if (selected === 2) value = headerOptions.value.water.WaterToLyeRatio

		setWaterLyePercent(selected, value)
		getProperties()
		ChangeSuperFat(headerOptions.value.superFat)
	}

	function ChangeFragrance(value: number): void {
		headerOptions.value.fragrance.value = value
		RecipeTotal.value.FragranceWeight = Math.round(
			(((RecipeTotal.value.weightOils / 100) * headerOptions.value.fragrance.value) / 1000) * 100,
		)
	}

	function ChangeSuperFat(value: number): void {
		headerOptions.value.superFat = value
		calcLye()
	}

	return {
		Oils,
		headerOptions,
		OilProperties,
		RecipeTotal,
		AddedOils,
		soapProperties,
		getTypeOfLye,
		getRecipeTotal,
		getSoapProperties,
		setTypeOfLye,
		ClickedOil,
		showTheInfo,
		setWaterLyePercent,
		calcLye,
		RemoveOils,
		getProperties,
		AddedOilsWeight,
		ChangeFragrance,
		ChangeSuperFat,
	}
})
