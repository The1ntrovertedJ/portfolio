/* ============ EDIT YOUR CONTENT HERE ============
   Change any text below and the page updates.
   The about text accepts links like <a href='https://...'>text</a>.
   To add a blog post, copy one {...} under posts and edit it, newest first.
   Give a post a url to link out instead of opening inline. */
var SITE = {
	name: 'Japhet Daisi',
	title: 'japhy',
	role: 'Founder of Verza. Software engineer.',
	about: [
		'Hey, I’m Japhet, but most people call me Japhy.',
		"I’m the founder of <a href='#'>Verza.org</a>. Verza is a digital product agency built for the ambitious. We help startups and enterprises turn bold ideas into sleek, scalable products — without the corporate stiffness. Our team blends creative design with deep technical skill to ship software that doesn’t just work — it wins.",
	],
	links: [
		['github', 'https://github.com/The1ntrovertedJ'],
		['linkedin', 'https://linkedin.com/in/theintrovertedj'],
		['x', 'https://x.com/TheIntrovertedJ'],
		['discord', 'https://discord.com/users/1352234802182623295'],
		['email', 'mailto:daisioluwatobiloba441@gmail.com'],
	],
	posts: [
		{
			date: 'Oct 2026',
			title: 'Hello, world',
			body: [
				'I’ve been meaning to do this for ages: make a place to write about the things I can’t stop nerding out over. Hi, I’m Japhy. This is that place.',

				'Naturally, making a blog turned into an excuse to rebuild my personal site. I know that’s a deeply nerdy thing to be pleased about. I’m pleased about it anyway.',

				'The site runs on Next.js and lives on Netlify. That’s the whole tech rundown for now. I’m saving the longer version for another post, but I’m having a great time with this stack.',

				"You can catch up with me on Twitter when there's anything happening.",

				'Thanks for reading. 🙂',

				'—Japhy',
			],
		},
		{
			date: 'Soon',
			title: 'How I cut API response time by over 50%',
			body: [
				'A write-up of the query tuning and architectural refactoring behind it is on the way.',
			],
		},
		{
			date: 'Dec 2026',
			title: 'Building Mentarly',
			body: [
				'Where Does Your Subscription Money Go?',

				'One subscription seems harmless. A few more add convenience: music for the commute, films for the weekend, extra cloud storage, a tool for work. Then a free trial rolls into a paid plan, or an old service keeps renewing long after you’ve stopped using it.',

				'The problem usually isn’t one subscription. It’s losing track of the whole collection.',

				'The quiet cost of “just one more”',

				'Subscriptions are designed to be easy to start and easy to forget. Their charges arrive on different days, at different prices, through different accounts. When you look at each one separately, the cost may not feel significant. Together, they can take up more of your monthly budget than you intended.',

				'A quick subscription check can help you see what you’re paying for and decide what still earns its place.',

				'Make the list easier to manage',

				'When your subscriptions are scattered across emails, app stores, bank statements, and memory, reviewing them can feel like a project. Keeping them together makes it easier to understand what you have and what it costs.',

				'That’s where Mentarly comes in. It helps bring your subscriptions into view so you can stay on top of recurring expenses and make more deliberate decisions about what to keep.',

				'A few minutes of review can make your monthly spending feel less mysterious. Start with the subscriptions you remember. You might be surprised by what else turns up.',
			],
		},
	],
};
/* ============ END OF CONTENT ============ */

(function () {
	var S = SITE,
		D = document,
		R = matchMedia('(prefers-reduced-motion: reduce)').matches;
	var E = function (s) {
		return String(s).replace(/[&<>"]/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
		});
	};
	var M = function (a, f) {
		return a.map(f).join('');
	};
	D.title = S.name;

	function post(p, n) {
		var i = ' style="--i:' + (6 + n) + '"',
			h = '<time>' + E(p.date) + '</time><span>' + E(p.title) + '</span>';
		if (p.url)
			return (
				'<li class="a"' +
				i +
				'><a class="pr" href="' +
				E(p.url) +
				'" target="_blank" rel="noopener">' +
				h +
				'</a></li>'
			);
		return (
			'<li class="a"' +
			i +
			'><button class="pr" aria-expanded="false">' +
			h +
			'<i aria-hidden="true">+</i></button><div class="bd"><div>' +
			M(p.body || [], function (t) {
				return '<p>' + E(t) + '</p>';
			}) +
			'</div></div></li>'
		);
	}
	D.getElementById('app').innerHTML =
		'<h1 class="a">' +
		E(S.name) +
		'</h1><p class="role a" style="--i:1">' +
		E(S.role) +
		'</p>' +
		M(S.about, function (p, n) {
			return '<p class="bio a" style="--i:' + (n + 2) + '">' + p + '</p>';
		}) +
		'<p class="links a" style="--i:4">' +
		M(S.links, function (l) {
			return (
				'<a href="' +
				E(l[1]) +
				'"' +
				(/^mailto:/.test(l[1]) ? '' : ' target="_blank" rel="noopener"') +
				'>' +
				E(l[0]) +
				'</a>'
			);
		}) +
		'</p>' +
		'<h2 class="a" style="--i:5">writing</h2><ul>' +
		M(S.posts, post) +
		'</ul>' +
		'<footer class="a" style="--i:9">© 2026 ' +
		E(S.name) +
		'</footer>';

	D.addEventListener('click', function (e) {
		var b = e.target.closest('button.pr');
		if (!b) return;
		b.setAttribute('aria-expanded', b.parentNode.classList.toggle('open'));
	});

	/* space: drifting stars and an orbiting solar system */
	var cv = D.getElementById('space'),
		g = cv.getContext('2d'),
		W = 0,
		H = 0,
		dpr = 1,
		cx = 0,
		cy = 0,
		u = 0,
		stars = [],
		mx = 0,
		my = 0,
		px = 0,
		py = 0,
		last = 0;
	/* orbit radius (units), body size (px), color, start angle, ring */
	var P = [
		[1.6, 2.4, '#a9a39a', 0],
		[2.5, 3.6, '#e6c89a', 1.3],
		[3.5, 4.2, '#6a9be0', 2.6],
		[4.7, 3.4, '#c9694b', 3.9],
		[6.2, 8, '#d9b98c', 5.1],
		[7.8, 6.5, '#e8dcaf', 0.7, 1],
	];
	function size() {
		dpr = Math.min(window.devicePixelRatio || 1, 2);
		W = innerWidth;
		H = innerHeight;
		cv.width = W * dpr;
		cv.height = H * dpr;
		var wide = W > 760;
		cx = wide ? W * 0.76 : W * 0.5;
		cy = wide ? H * 0.38 : H * 0.16;
		u = wide ? Math.min(W, H) * 0.06 : W * 0.045;
		stars = [];
		for (var i = 0, n = Math.min(260, Math.round((W * H) / 5200)); i < n; i++)
			stars.push({
				x: Math.random() * W,
				y: Math.random() * H,
				z: Math.random() * 0.9 + 0.1,
				p: Math.random() * 6.3,
				s: Math.random() * 0.8 + 0.4,
			});
	}
	function body(o, x, y, a) {
		var r = o[1] * (1 + 0.18 * Math.sin(a)) * (u < 40 ? 0.8 : 1),
			d = Math.sqrt(x * x + y * y) || 1,
			gr = g.createRadialGradient(
				x - (x / d) * r * 0.4,
				y - (y / d) * r * 0.4,
				0,
				x,
				y,
				r * 1.1,
			);
		gr.addColorStop(0, o[2]);
		gr.addColorStop(1, '#151515');
		if (o[4]) {
			g.strokeStyle = 'rgba(232,220,175,.5)';
			g.lineWidth = 1.2;
			g.beginPath();
			g.ellipse(x, y, r * 2.1, r * 0.6, -0.2, 0, 6.2832);
			g.stroke();
		}
		g.fillStyle = gr;
		g.beginPath();
		g.arc(x, y, r, 0, 6.2832);
		g.fill();
		if (o[4]) {
			g.beginPath();
			g.ellipse(x, y, r * 2.1, r * 0.6, -0.2, 0, Math.PI);
			g.stroke();
		}
	}
	function frame(t) {
		var dt = Math.min((t - last) / 1000 || 0, 0.05),
			T = t / 1000;
		last = t;
		g.setTransform(dpr, 0, 0, dpr, 0, 0);
		g.clearRect(0, 0, W, H);
		px += (mx - px) * Math.min(1, dt * 3);
		py += (my - py) * Math.min(1, dt * 3);
		g.fillStyle = '#fff';
		for (var i = 0; i < stars.length; i++) {
			var s = stars[i];
			s.x -= s.z * 7 * dt;
			s.y += s.z * 1.2 * dt;
			if (s.x < 0) s.x += W;
			if (s.y > H) s.y -= H;
			g.globalAlpha =
				(0.3 + 0.7 * s.z) * (0.65 + 0.35 * Math.sin(T * s.s * 1.6 + s.p));
			var z = 0.6 + s.z * 1.3;
			g.fillRect(
				(((s.x - px * s.z * 18) % W) + W) % W,
				(((s.y - py * s.z * 18) % H) + H) % H,
				z,
				z,
			);
		}
		g.globalAlpha = 1;
		g.save();
		g.translate(cx, cy);
		g.rotate(-0.22);
		g.strokeStyle = 'rgba(255,255,255,.09)';
		g.lineWidth = 1;
		var f = [],
			b = [];
		P.forEach(function (o) {
			var rx = o[0] * u,
				ry = rx * 0.34,
				a = o[3] + (1.4 / Math.pow(o[0], 1.5)) * T;
			g.beginPath();
			g.ellipse(0, 0, rx, ry, 0, 0, 6.2832);
			g.stroke();
			(Math.sin(a) < 0 ? b : f).push([
				o,
				Math.cos(a) * rx,
				Math.sin(a) * ry,
				a,
			]);
		});
		b.forEach(function (q) {
			body(q[0], q[1], q[2], q[3]);
		});
		var sr = u * 3 * (1 + 0.03 * Math.sin(T * 1.1)),
			sg = g.createRadialGradient(0, 0, 0, 0, 0, sr);
		sg.addColorStop(0, '#fff6df');
		sg.addColorStop(0.14, '#ffe2a8');
		sg.addColorStop(0.17, 'rgba(255,190,100,.35)');
		sg.addColorStop(1, 'rgba(255,170,80,0)');
		g.fillStyle = sg;
		g.beginPath();
		g.arc(0, 0, sr, 0, 6.2832);
		g.fill();
		f.forEach(function (q) {
			body(q[0], q[1], q[2], q[3]);
		});
		g.restore();
	}
	function loop(t) {
		frame(t);
		if (!R) requestAnimationFrame(loop);
	}
	addEventListener('resize', function () {
		size();
		if (R) frame(0);
	});
	addEventListener('pointermove', function (e) {
		mx = e.clientX / W - 0.5;
		my = e.clientY / H - 0.5;
	});
	size();
	requestAnimationFrame(loop);
})();
