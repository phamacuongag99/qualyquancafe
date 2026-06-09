import { useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  SectionList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BillFooter } from '@/components/BillFooter';
import { CategoryBar } from '@/components/CategoryBar';
import { ProductCard } from '@/components/ProductCard';
import { SearchBar } from '@/components/SearchBar';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import type { Product } from '@/types';

type ProductSection = {
  title: string;
  data: Product[];
};

export default function MenuScreen() {
  const router = useRouter();
  const {
    categories,
    products,
    order,
    isLoading,
    addToOrder,
    increaseQuantity,
    decreaseQuantity,
    confirmSale,
  } = useApp();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const searchFilteredProducts = useMemo(() => {
    if (!search.trim()) return products;
    const q = search.trim().toLowerCase();
    return products.filter((p) => p.name.toLowerCase().includes(q));
  }, [products, search]);

  const groupedSections = useMemo((): ProductSection[] => {
    const sortedCategories = [...categories].sort((a, b) => a.order - b.order);
    return sortedCategories
      .map((cat) => ({
        title: cat.name,
        data: searchFilteredProducts.filter((p) => p.categoryId === cat.id),
      }))
      .filter((section) => section.data.length > 0);
  }, [categories, searchFilteredProducts]);

  const categoryProducts = useMemo(() => {
    if (!selectedCategory) return [];
    return searchFilteredProducts.filter((p) => p.categoryId === selectedCategory);
  }, [searchFilteredProducts, selectedCategory]);

  const orderDetails = useMemo(() => {
    return order
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return { ...item, product };
      })
      .filter(Boolean) as { productId: string; quantity: number; product: (typeof products)[0] }[];
  }, [order, products]);

  const orderQuantityMap = useMemo(() => {
    const map: Record<string, number> = {};
    order.forEach((item) => {
      map[item.productId] = item.quantity;
    });
    return map;
  }, [order]);

  const totalQuantity = orderDetails.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = orderDetails.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleAdd = (productId: string) => addToOrder(productId);
  const handleIncrease = (productId: string) => increaseQuantity(productId);
  const handleDecrease = (productId: string) => decreaseQuantity(productId);

  const renderProduct = useCallback(
    ({ item }: { item: Product }) => (
      <ProductCard
        product={item}
        quantity={orderQuantityMap[item.id] ?? 0}
        onAdd={() => handleAdd(item.id)}
        onIncrease={() => handleIncrease(item.id)}
        onDecrease={() => handleDecrease(item.id)}
      />
    ),
    [orderQuantityMap]
  );

  const renderSectionHeader = useCallback(
    ({ section }: { section: ProductSection }) => (
      <Text style={styles.sectionHeader}>{section.title}</Text>
    ),
    []
  );

  const emptyComponent = (
    <View style={styles.empty}>
      <Text style={styles.emptyText}>
        {products.length === 0
          ? 'Chưa có sản phẩm.\nVào tab Quản lý để thêm.'
          : 'Không tìm thấy sản phẩm.'}
      </Text>
    </View>
  );

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Thực đơn</Text>
        <SearchBar value={search} onChangeText={setSearch} />
        <CategoryBar
          categories={categories}
          selectedId={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </View>

      {selectedCategory === null ? (
        <SectionList
          sections={groupedSections}
          keyExtractor={(item) => item.id}
          style={styles.productList}
          contentContainerStyle={styles.productListContent}
          stickySectionHeadersEnabled={false}
          renderSectionHeader={renderSectionHeader}
          renderItem={renderProduct}
          ListEmptyComponent={emptyComponent}
        />
      ) : (
        <FlatList
          data={categoryProducts}
          keyExtractor={(item) => item.id}
          style={styles.productList}
          contentContainerStyle={styles.productListContent}
          renderItem={renderProduct}
          ListEmptyComponent={emptyComponent}
        />
      )}

      <BillFooter
        totalQuantity={totalQuantity}
        subtotal={subtotal}
        onViewBill={() => {
          if (confirmSale()) router.push('/bill');
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: '800',
    color: Colors.primary,
    marginBottom: Spacing.md,
  },
  productList: {
    flex: 1,
  },
  productListContent: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
    flexGrow: 1,
  },
  sectionHeader: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.primary,
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: Spacing.xl * 2,
  },
  emptyText: {
    fontSize: FontSize.md,
    color: Colors.textLight,
    textAlign: 'center',
    lineHeight: 24,
  },
});
