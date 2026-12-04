/**
 * Отдельное окно скачивания.
 * Внутри iframe скачать файл напрямую нельзя, поэтому файл отдаётся из нового окна.
 * Окно нужно открывать сразу по клику ( до любых await ), иначе браузер его заблокирует.
 * В HTML попадает только оформление, значения пишутся через textContent.
 */

const CLOSE_DELAY_SECONDS = 5

const PAGE = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Скачивание</title>
<style>
	* { box-sizing: border-box; }
	html, body { height: 100%; margin: 0; }
	body {
		display: flex; align-items: center; justify-content: center; padding: 20px;
		font-family: "Segoe UI", Roboto, Arial, sans-serif; font-size: 14px; color: #1f2933;
		background: linear-gradient( 160deg, #eef5f0 0%, #e3ecf7 100% );
	}
	.card {
		width: 100%; max-width: 420px; padding: 24px; border-radius: 14px; background: #fff;
		box-shadow: 0 10px 30px rgba( 31, 41, 51, 0.12 );
	}
	.head { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; }
	.icon {
		flex: none; width: 46px; height: 46px; border-radius: 10px; background: #1d6f42; color: #fff;
		display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 700;
	}
	.title { font-size: 12px; color: #7b8794; text-transform: uppercase; letter-spacing: 0.04em; }
	.file { margin-top: 2px; font-size: 15px; font-weight: 600; word-break: break-word; }
	.status { display: flex; align-items: center; gap: 10px; min-height: 24px; font-weight: 600; }
	.mark { flex: none; width: 18px; height: 18px; border-radius: 50%; }
	.work .mark { border: 2px solid #cfe3d7; border-top-color: #1d6f42; animation: spin 0.8s linear infinite; }
	.done .mark { background: #1d6f42; }
	.done .mark::after {
		content: ""; display: block; width: 5px; height: 9px; margin: 2px 0 0 6px;
		border: solid #fff; border-width: 0 2px 2px 0; transform: rotate( 45deg );
	}
	.fail .mark { background: #c0392b; }
	.fail .mark::after { content: "!"; display: block; color: #fff; font-size: 13px; line-height: 18px; text-align: center; }
	.done .status { color: #1d6f42; }
	.fail .status { color: #c0392b; }
	.bar { height: 6px; margin: 12px 0 18px; border-radius: 3px; background: #e4ebe7; overflow: hidden; }
	.bar i { display: block; height: 100%; border-radius: 3px; background: #1d6f42; }
	.work .bar i { width: 35%; animation: slide 1.2s ease-in-out infinite; }
	.done .bar i { width: 100%; }
	.fail .bar i { width: 100%; background: #c0392b; }
	dl { margin: 0; border-top: 1px solid #edf0f2; }
	dl div { display: flex; justify-content: space-between; gap: 16px; padding: 8px 0; border-bottom: 1px solid #edf0f2; }
	dt { color: #7b8794; }
	dd { margin: 0; text-align: right; font-weight: 500; word-break: break-word; }
	.foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 18px; min-height: 34px; }
	.note { font-size: 12px; color: #7b8794; }
	.actions { display: flex; gap: 8px; }
	button, a.button {
		padding: 7px 14px; border: 1px solid #cbd2d9; border-radius: 8px; background: #fff; color: #1f2933;
		font: inherit; font-size: 13px; text-decoration: none; cursor: pointer;
	}
	a.button { border-color: #1d6f42; background: #1d6f42; color: #fff; }
	button:hover { background: #f5f7fa; }
	a.button:hover { background: #185c37; }
	[hidden] { display: none !important; }
	@keyframes spin { to { transform: rotate( 360deg ); } }
	@keyframes slide { 0% { margin-left: -35%; } 100% { margin-left: 100%; } }
</style>
</head>
<body>
	<div class="card work" id="card">
		<div class="head">
			<div class="icon">X</div>
			<div>
				<div class="title">Выгрузка в Excel</div>
				<div class="file" id="file"></div>
			</div>
		</div>
		<div class="status"><span class="mark"></span><span id="status"></span></div>
		<div class="bar"><i></i></div>
		<dl id="details"></dl>
		<div class="foot">
			<div class="note" id="note"></div>
			<div class="actions">
				<a class="button" id="again" hidden>Скачать ещё раз</a>
				<button type="button" id="close">Закрыть</button>
			</div>
		</div>
	</div>
</body>
</html>`

const setText = (tab: Window, id: string, value: string) => {
	const element = tab.document.getElementById(id)
	if (element) element.textContent = value
}

const setState = (tab: Window, state: 'work' | 'done' | 'fail') => {
	const card = tab.document.getElementById('card')
	if (card) card.className = `card ${state}`
}

const formatSize = (bytes: number) => {
	if (bytes < 1024) return `${bytes} Б`
	if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1).replace('.', ',')} КБ`
	return `${(bytes / 1024 / 1024).toFixed(1).replace('.', ',')} МБ`
}

const isAlive = (tab: Window) => !!tab && !tab.closed

/** Строки «название — значение» под полосой хода. */
export const setDownloadDetails = (tab: Window, details: { [label: string]: string }) => {
	if (!isAlive(tab)) return

	const list = tab.document.getElementById('details')
	if (!list) return

	while (list.firstChild) list.removeChild(list.firstChild)
	Object.keys(details).forEach((label) => {
		const item = tab.document.createElement('div')
		const dt = tab.document.createElement('dt')
		const dd = tab.document.createElement('dd')
		dt.textContent = label
		dd.textContent = details[label]
		item.appendChild(dt)
		item.appendChild(dd)
		list.appendChild(item)
	})
}

/** Открывает окно скачивания. Вернёт null, если браузер запретил всплывающие окна. */
export const openDownloadWindow = (fileName: string, details: { [label: string]: string } = {}): Window | null => {
	const width = 480
	const height = 460
	const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - width) / 2))
	const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - height) / 2))

	const tab = window.open('', '_blank', `popup=yes,width=${width},height=${height},left=${left},top=${top}`)
	if (!tab) return null

	tab.document.open()
	tab.document.write(PAGE)
	tab.document.close()

	tab.document.title = `Скачивание: ${fileName}`
	setText(tab, 'file', fileName)
	setText(tab, 'status', "Формируется файл…")
	setText(tab, 'note', "Не закрывайте окно")
	setDownloadDetails(tab, details)

	const closeButton = tab.document.getElementById('close')
	if (closeButton) closeButton.onclick = () => { tab.close() }

	return tab
}

/** Отдаёт готовый файл из окна. Вернёт false, если окно уже закрыто. */
export const finishDownloadWindow = (tab: Window, blob: Blob, fileName: string, details: { [label: string]: string } = {}): boolean => {
	if (!isAlive(tab)) return false

	// Ссылка создаётся в самом окне и живёт, пока оно открыто
	const url = ((tab as any).URL || URL).createObjectURL(blob)

	const again = tab.document.getElementById('again') as HTMLAnchorElement
	if (again) {
		again.href = url
		again.download = fileName
		again.hidden = false
	}

	const link = tab.document.createElement('a')
	link.href = url
	link.download = fileName
	link.style.display = 'none'
	tab.document.body.appendChild(link)
	link.click()
	tab.document.body.removeChild(link)

	setState(tab, 'done')
	setText(tab, 'status', "Файл скачан")
	setDownloadDetails(tab, { ...details, "Размер": formatSize(blob.size) })

	let seconds = CLOSE_DELAY_SECONDS
	let stopped = false
	const tick = () => {
		if (stopped || !isAlive(tab)) return
		if (seconds <= 0) {
			tab.close()
			return
		}
		setText(tab, 'note', `Окно закроется через ${seconds} с`)
		seconds -= 1
		tab.setTimeout(tick, 1000)
	}
	tick()

	// Передумал закрывать — отсчёт останавливается
	if (again) {
		again.onclick = () => {
			stopped = true
			setText(tab, 'note', "")
		}
	}

	return true
}

export const failDownloadWindow = (tab: Window, message: string) => {
	if (!isAlive(tab)) return

	setState(tab, 'fail')
	setText(tab, 'status', message)
	setText(tab, 'note', "")
}
