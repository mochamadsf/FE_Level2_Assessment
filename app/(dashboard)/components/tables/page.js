'use client'
// import node module libraries
import { useEffect, useState, Fragment } from 'react';
import axios from 'node_modules/axios';
import { Col, Row, Card, Table, Nav, Tab, Container } from 'react-bootstrap';

// import widget/custom components
import { HighlightCode }  from 'widgets';

// import react code data file
import {
	BasicTableCode,
	DarkTableCode,
	TableHeadCode,
	StripedTableCode,
	TableVariantCode,
	BorderedTableCode,
	BorderlessTableCode,
	HoverableRowsCode,
	SmallTableCode,
	ContextualClassesCode,
	ResponsiveTableCode
} from 'data/code/TablesCode';

export default function Tables() {

	const [products, setProducts] = useState([])

	useEffect(() => {
		const getproducts = async () => {
			try {
				const res = await axios.get('/api/getproducts')
				setProducts(res.data)
			} catch (err) {
				console.error("error fetching products", err)
			}
		}
		getproducts();
	}, [])

	return (
		<Container fluid className="p-6">
			<Row>
				<Col lg={12} md={12} sm={12}>
					<div className="border-bottom pb-4 mb-4 d-md-flex align-items-center justify-content-between">
						<div className="mb-3 mb-md-0">
							<h1 className="mb-1 h2 fw-bold">Tables</h1>
						</div>
					</div>
				</Col>
			</Row>

			{/* responsive-tables */}
			<Row>
				<Col xl={12} lg={12} md={12} sm={12}>
					<Tab.Container id="tab-container-11" defaultActiveKey="design">
						<Card>
							<Card.Header className="border-bottom-0 p-0">
								<Nav className="nav-lb-tab">
									<Nav.Item>
										<Nav.Link eventKey="design" className="mb-sm-3 mb-md-0">
											Products
										</Nav.Link>
									</Nav.Item>
								</Nav>
							</Card.Header>
							<Card.Body className="p-0">
								<Tab.Content>
									<Tab.Pane eventKey="design" className="pb-4 p-4">
										{/* code started */}
										<Table responsive className="text-nowrap">
											<thead>
												<tr>
													<th scope="col">ID</th>
													<th scope="col">Product Name</th>
													<th scope="col">Product Brand</th>
													<th scope="col">Product Owner</th>
												</tr>
											</thead>
											<tbody>
												{ Array.isArray(products) && products.length > 0 ? (
													products.map((product) => (
														<tr key={ product.product_id }>
															<td>{ product.product_id }</td>
															<td>{ product.product_name }</td>
															<td>{ product.product_brand }</td>
															<td>{ product.owner_name }</td>
														</tr>
													))
												) : (
													<tr>
														<td colSpan={4}>Data Product tidak ditemukan...</td>
													</tr>
												)}
											</tbody>
										</Table>
										{/* end of code */}
									</Tab.Pane>
									<Tab.Pane eventKey="react" className="pb-4 p-4 react-code">
										<HighlightCode code={ResponsiveTableCode} />
									</Tab.Pane>
								</Tab.Content>
							</Card.Body>
						</Card>
					</Tab.Container>
				</Col>
			</Row>
			{/* end of responsive-tables */}
		</Container>
	);
};
