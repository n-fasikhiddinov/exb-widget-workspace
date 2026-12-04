import XlsxPopulate from 'xlsx-populate/browser/xlsx-populate'
import {
	uName, uType, type ExportRecords, type StatCell
} from '../../config'

export const DAILY_EXPORT = "Excel ( Кунлик )"

// Ноль показывается как "-", но в ячейке остаётся числом
const COUNT_FORMAT = '#,##0;-#,##0;"-"'
const AREA_FORMAT = '#,##0.00;-#,##0.00;"-"'

const FILL_TOTAL = 'FFFF00'
const FILL_ODD = 'DDEBF7'
const FILL_EVEN = 'FFFFFF'

const START_COL = 2
const TYPE_START_COL = START_COL + 1
const LAST_COL = TYPE_START_COL + (uType.length * 2) - 1
const JAMI_INDEX = uName.indexOf("Жами")

const toNumber = (value: any) => {
	const n = Number(value || 0)
	return Number.isFinite(n) ? n : 0
}

const toArea = (value: any) => Math.round(toNumber(value) * 100) / 100

export const getExportFileName = (name: string) => `Geologiya ${name}.xlsx`

/**
 * Собирает Excel и возвращает готовый файл.
 * Возвращает null, если выгружать нечего.
 */
export const exportHandler = async (records: ExportRecords, name: string, availableIndex: number = -1): Promise<Blob | null> => {
	if (!records || Object.keys(records).length === 0) return null

	const cDate = new Date()

	if (name === DAILY_EXPORT) {
		const currentYear = String(cDate.getFullYear())
		const currentYearKey = records[currentYear] ? currentYear : `${currentYear} йил`
		if (records[currentYearKey]) {
			records = { [currentYearKey]: records[currentYearKey] }
		}
	}

	const yearKeys = Object.keys(records)

	const workbook = await XlsxPopulate.fromBlankAsync()
	const sheet = workbook.sheet(0)

	const mainStyle = {
		bold: true,
		border: true,
		horizontalAlignment: "center",
		verticalAlignment: "center",
		fill: 'F2F2F2'
	}
	const headerStyle = {
		...mainStyle,
		fontSize: 12,
		wrapText: true,
		fill: 'B4C6E7'
	}

	let row = 2

	sheet.row(row).height(72)
	sheet.range(row, START_COL, row, LAST_COL)
		.merged(true)
		.value("Ўзбекистон Республикаси Президентининг 2024 йил 14 октябрдаги\nПФ-155-сон Фармони 1-иловаси 2-банди ижроси бўйича кунлик\nТАҲЛИЛИЙ ЖАДВАЛ")
		.style({
			...mainStyle,
			wrapText: true,
			fontSize: 16,
			fill: 'ffffff'
		})
	row += 1

	sheet.row(row).height(15)
	sheet.range(row, START_COL, row, LAST_COL)
		.merged(true)
		.value(`${cDate.toLocaleDateString()} йил холатига`)
		.style({
			...mainStyle,
			horizontalAlignment: 'right',
			fontSize: 12
		})
	row += 1

	sheet.row(row).height(42)
	sheet.row(row + 1).height(38)
	sheet.column(START_COL).width(38)

	sheet.range(row, START_COL, row + 1, START_COL)
		.merged(true)
		.value(availableIndex < 0 ? "Ҳудуд номи" : uName[availableIndex])
		.style(headerStyle)

	uType.forEach((type, index) => {
		const col = TYPE_START_COL + (index * 2)
		sheet.column(col).width(14)
		sheet.column(col + 1).width(16)
		sheet.range(row, col, row, col + 1)
			.merged(true)
			.value(type)
			.style(headerStyle)
		sheet.cell(row + 1, col)
			.value("сони")
			.style(headerStyle)
		sheet.cell(row + 1, col + 1)
			.value("майдони (га)")
			.style(headerStyle)
	})
	row += 1
	sheet.freezePanes(0, row)

	const firstDataRow = row + 1

	// Одна строка таблицы: название + пары ( сони, майдони ) числами
	const writeRow = (label: string, items: StatCell[], fill: string, bold: boolean, labelAlign: string) => {
		row += 1

		const values: any[] = [label]
		uType.forEach((_, typeIndex) => {
			const item = items?.[typeIndex]
			values.push(toNumber(item?.count), toArea(item?.sum))
		})

		sheet.row(row).height(22)
		sheet.range(row, START_COL, row, LAST_COL)
			.value([values])
			.style({
				border: true,
				bold,
				horizontalAlignment: "center",
				verticalAlignment: "center",
				fontSize: 12,
				fill
			})

		if (labelAlign !== 'center') {
			sheet.cell(row, START_COL).style('horizontalAlignment', labelAlign)
		}
	}

	if (availableIndex < 0) {
		yearKeys.forEach((yearKey) => {
			records[yearKey].forEach((monitoring, montIndex) => {
				if (!monitoring || monitoring.length === 0) return

				uName.forEach((regionName, index) => {
					const isJami = index === JAMI_INDEX
					const fill = isJami ? FILL_TOTAL : index & 1 ? FILL_ODD : FILL_EVEN
					const label = "  " + regionName + (isJami ? `${yearKeys.length !== 1 ? ' ' + yearKey : ''} (${montIndex + 1}-мониторинг)` : '')

					writeRow(label, monitoring[index], fill, isJami, isJami ? 'center' : 'left')
				})
			})
		})
	}
	else {
		yearKeys.forEach((yearKey, yearIndex) => {
			records[yearKey].forEach((monitoring, montIndex) => {
				if (!monitoring || monitoring.length === 0 || !monitoring[availableIndex]) return

				const fill = yearIndex & 1 ? FILL_ODD : FILL_EVEN
				writeRow(`  ${yearKey} (${montIndex + 1}-мониторинг)`, monitoring[availableIndex], fill, true, 'center')

				// В строке региона жирным остаётся только название
				sheet.range(row, TYPE_START_COL, row, LAST_COL).style('bold', false)
			})
		})
	}

	if (row >= firstDataRow) {
		uType.forEach((_, index) => {
			const col = TYPE_START_COL + (index * 2)
			sheet.range(firstDataRow, col, row, col).style('numberFormat', COUNT_FORMAT)
			sheet.range(firstDataRow, col + 1, row, col + 1).style('numberFormat', AREA_FORMAT)
		})
	}

	return await workbook.outputAsync()
}
