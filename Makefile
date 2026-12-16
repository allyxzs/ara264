.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara264 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara264 demo

grafico:
	./bin/ara264 grafico > assets/grafico.svg

serve:
	./bin/ara264 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara264 grafico > /tmp/grafico-264.svg
	diff assets/grafico.svg /tmp/grafico-264.svg
	./bin/ara264 demo > /dev/null
	./bin/ara264 organizar exemplo/rede-exemplo.json > /dev/null

clean:
	rm -rf node_modules dist
