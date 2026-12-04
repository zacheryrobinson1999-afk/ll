import assert from 'node:assert/strict';
import test from 'node:test';
import { IMPORTED_MANUAL_DOCS } from '../../../api-server/src/lib/catalog/importedManuals';
import { EXISTING_TECH_DOCS, TECH_DOCS, docUrl } from './techDocs';

test('the 41 uploaded manuals are integrated once without filename doubles', () => {
  assert.equal(IMPORTED_MANUAL_DOCS.length, 41);
  assert.equal(new Set(IMPORTED_MANUAL_DOCS.map(doc => doc.id)).size, 41);
  assert.equal(new Set(IMPORTED_MANUAL_DOCS.map(doc => doc.cleanFile)).size, 41);
  const existingNames = new Set(EXISTING_TECH_DOCS.map(doc => doc.cleanFile));
  for (const doc of IMPORTED_MANUAL_DOCS) {
    assert.ok(!existingNames.has(doc.cleanFile), doc.cleanFile);
    assert.equal(TECH_DOCS.filter(item => item.id === doc.id).length, 1);
    assert.equal(doc.fileName, doc.cleanFile);
    assert.equal(doc.preparedFilename, doc.cleanFile);
    assert.equal(docUrl(doc), `/api/docs/${encodeURIComponent(doc.cleanFile)}`);
    assert.ok(doc.manufacturer);
    assert.ok(doc.sourceSystem);
    assert.ok(doc.documentType);
  }
  assert.doesNotMatch(JSON.stringify(IMPORTED_MANUAL_DOCS), /https?:\/\//i);
});
