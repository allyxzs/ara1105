.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1105 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1105 demo

grafico:
	./bin/ara1105 grafico > assets/grafico.svg

serve:
	./bin/ara1105 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1105 grafico > /tmp/ara1105-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1105-grafico-check.svg
	./bin/ara1105 demo > /dev/null
	./bin/ara1105 demo --lang pt > /dev/null
	./bin/ara1105 demo --lang es > /dev/null
	./bin/ara1105 analyze exemplo/refeicoes.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
