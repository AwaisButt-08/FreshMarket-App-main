import React from 'react';
import { Categories } from '../../constants/Categories.jsx';
import { SHOP_STORES } from '../../constants/stores.js';

const CatalogueFilter = ({
    category,
    storeId,
    onCategoryChange,
    onStoreChange
})    => {
    return (
        <div className="flex flex-wrap gap-4">

            {/* Category Filter */}
            <div>
                <label
                    htmlFor="category"
                    className="mb-1 block text-sm font-medium text-gray-700"
                >
                    Category
                </label>

                <select
                    id="category"
                    value={category}
                    onChange={(e) => onCategoryChange(e.target.value)}
                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
                >
                    <option value="">All categories</option>

                    {Categories.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
            </div>

            {/* Store Filter */}
            <div>
                <label
                    htmlFor="store"
                    className="mb-1 block text-sm font-medium text-gray-700"
                >
                    Store
                </label>

                <select
                    id="store"
                    value={storeId}
                    onChange={(e) => onStoreChange(e.target.value)}
                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
                >
                    <option value="">All stores</option>

                    {SHOP_STORES.map((store) => (
                        <option key={store.id} value={store.id}>
                            {store.name}
                        </option>
                    ))}
                </select>
            </div>

        </div>
    );
};

export default CatalogueFilter;